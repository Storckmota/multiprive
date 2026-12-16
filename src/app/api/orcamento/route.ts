import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import {
  ASSUNTOS_ORCAMENTO,
  CORES_SECCIONADAS,
  EMPRESA,
  TIPOS_CLIENTE,
} from '@/content/empresa';

export const runtime = 'nodejs';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Limite de envios por IP (máximo 5 pedidos por janela de 15 minutos)
const JANELA_MS = 15 * 60 * 1000;
const MAX_PEDIDOS_JANELA = 5;
const historicoIps = new Map<string, number[]>();

function obterIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'desconhecido';
  }
  return request.headers.get('x-real-ip') || 'desconhecido';
}

function verificarLimite(ip: string): boolean {
  const agora = Date.now();
  const registos = (historicoIps.get(ip) ?? []).filter((ts) => agora - ts < JANELA_MS);
  if (registos.length >= MAX_PEDIDOS_JANELA) {
    historicoIps.set(ip, registos);
    return false;
  }
  registos.push(agora);
  historicoIps.set(ip, registos);
  return true;
}

function limparTexto(valor: unknown, max: number): string {
  if (typeof valor !== 'string') return '';
  return valor.replace(/[\r\0]/g, '').trim().slice(0, max);
}

export async function POST(request: NextRequest) {
  const ip = obterIp(request);
  if (!verificarLimite(ip)) {
    return NextResponse.json(
      {
        ok: false,
        sent: false,
        code: 'RATE_LIMITED',
        error:
          'Foram efetuados vários pedidos em pouco tempo. Aguarde alguns minutos ou ligue diretamente para o 253 687 060.',
      },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      {
        ok: false,
        sent: false,
        code: 'INVALID_JSON',
        error: 'O pedido enviado não tem um formato válido.',
      },
      { status: 400 }
    );
  }

  // Campo oculto anti-spam (honeypot): rejeita sem mentir que foi enviado
  const honeypot = limparTexto(body.website, 200);
  if (honeypot.length > 0) {
    return NextResponse.json(
      {
        ok: false,
        sent: false,
        code: 'SPAM_DETECTED',
        error: 'Pedido recusado pela verificação anti-spam.',
      },
      { status: 400 }
    );
  }

  const nome = limparTexto(body.nome, 120);
  const telefone = limparTexto(body.telefone, 30);
  const email = limparTexto(body.email, 160);
  const tipoCliente = limparTexto(body.tipoCliente, 40);
  const assunto = limparTexto(body.assunto, 80);
  const cor = limparTexto(body.cor, 40);
  const localidade = limparTexto(body.localidade, 100);
  const mensagem = limparTexto(body.mensagem, 2500);
  const consentimento = body.consentimento === true;

  const fieldErrors: Record<string, string> = {};
  if (nome.length < 2) {
    fieldErrors.nome = 'Indique o seu nome completo.';
  }
  if (!telefone && !email) {
    fieldErrors.contacto =
      'Indique pelo menos um telefone ou um endereço de e-mail para contacto.';
  }
  if (email && !EMAIL_REGEX.test(email)) {
    fieldErrors.email = 'Introduza um endereço de e-mail válido.';
  }
  if (mensagem.length < 10) {
    fieldErrors.mensagem =
      'Descreva o pedido ou as medidas aproximadas (mínimo 10 caracteres).';
  }
  if (!consentimento) {
    fieldErrors.consentimento =
      'Para enviar o pedido, confirme o consentimento de tratamento dos dados.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        sent: false,
        code: 'VALIDATION_ERROR',
        error: 'Verifique os campos assinalados antes de enviar o pedido.',
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const assuntoLabel =
    ASSUNTOS_ORCAMENTO.find((a) => a.value === assunto)?.label || 'Pedido de orçamento';
  const tipoLabel =
    TIPOS_CLIENTE.find((t) => t.value === tipoCliente)?.label || tipoCliente || 'Não indicado';
  const corInfo = CORES_SECCIONADAS.find((c) => c.id === cor);

  const destino = process.env.ORCAMENTO_TO || EMPRESA.email;
  const assuntoEmail = `[Site Multipreve] ${assuntoLabel}: ${nome}`;

  const corpoTexto = [
    'Novo pedido submetido através do site multipreve.pt',
    '--------------------------------------------------',
    `Nome: ${nome}`,
    `Tipo de cliente: ${tipoLabel}`,
    `Assunto: ${assuntoLabel}`,
    corInfo ? `Cor selecionada (porta seccionada): ${corInfo.nome} (${corInfo.codigo})` : null,
    `Telefone: ${telefone || 'Não indicado'}`,
    `E-mail: ${email || 'Não indicado'}`,
    `Localidade: ${localidade || 'Não indicada'}`,
    'Consentimento RGPD: Confirmado pelo remetente',
    '',
    'Mensagem:',
    mensagem,
  ]
    .filter((linha) => linha !== null)
    .join('\n');

  // 1) Tentativa via Resend API se RESEND_API_KEY estiver configurada
  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    const remetente = process.env.RESEND_FROM || 'Site Multipreve <noreply@multipreve.pt>';
    try {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: remetente,
          to: [destino],
          ...(email ? { reply_to: email } : {}),
          subject: assuntoEmail,
          text: corpoTexto,
        }),
      });

      if (!resendRes.ok) {
        const detalhe = await resendRes.text().catch(() => '');
        console.error('[orcamento] Erro Resend:', resendRes.status, detalhe);
        return NextResponse.json(
          {
            ok: false,
            sent: false,
            code: 'MAIL_DELIVERY_FAILED',
            error:
              'O servidor de correio devolveu um erro ao enviar o pedido. Os seus dados continuam preenchidos para poder ligar ou enviar diretamente por e-mail.',
          },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, sent: true }, { status: 200 });
    } catch (err) {
      console.error('[orcamento] Falha na ligação Resend:', err);
      return NextResponse.json(
        {
          ok: false,
          sent: false,
          code: 'MAIL_DELIVERY_FAILED',
          error:
            'Não foi possível contactar o serviço de envio de e-mail. Os seus dados continuam preenchidos para poder ligar ou enviar diretamente por e-mail.',
        },
        { status: 502 }
      );
    }
  }

  // 2) Tentativa via SMTP (nodemailer) se SMTP_HOST estiver configurado
  const smtpHost = process.env.SMTP_HOST;
  if (smtpHost) {
    const smtpPort = Number(process.env.SMTP_PORT || '587');
    const smtpSecure = process.env.SMTP_SECURE === 'true' || smtpPort === 465;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const remetente = process.env.SMTP_FROM || smtpUser || EMPRESA.email;

    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpSecure,
        ...(smtpUser && smtpPass
          ? { auth: { user: smtpUser, pass: smtpPass } }
          : {}),
      });

      await transporter.sendMail({
        from: remetente,
        to: destino,
        ...(email ? { replyTo: email } : {}),
        subject: assuntoEmail,
        text: corpoTexto,
      });

      return NextResponse.json({ ok: true, sent: true }, { status: 200 });
    } catch (err) {
      console.error('[orcamento] Erro SMTP:', err);
      return NextResponse.json(
        {
          ok: false,
          sent: false,
          code: 'MAIL_DELIVERY_FAILED',
          error:
            'Falha ao enviar a mensagem pelo servidor SMTP. Os seus dados continuam preenchidos para poder ligar ou enviar diretamente por e-mail.',
        },
        { status: 502 }
      );
    }
  }

  // 3) Nenhuma chave configurada: nunca fingir sucesso
  return NextResponse.json(
    {
      ok: false,
      sent: false,
      code: 'MAIL_NOT_CONFIGURED',
      error:
        'O envio automático do formulário ainda não está ligado ao servidor de e-mail neste ambiente. Os seus dados mantêm-se preenchidos abaixo para poder ligar ou abrir o pedido no seu cliente de e-mail.',
    },
    { status: 503 }
  );
}
