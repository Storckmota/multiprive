'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { FormEvent, Suspense, useEffect, useId, useRef, useState } from 'react';
import {
  ASSUNTOS_ORCAMENTO,
  CORES_SECCIONADAS,
  EMPRESA,
  TIPOS_CLIENTE,
} from '@/content/empresa';

interface FormularioOrcamentoProps {
  produtoInicial?: string;
  corInicial?: string;
  compacto?: boolean;
}

interface ErrosFormulario {
  nome?: string;
  contacto?: string;
  email?: string;
  mensagem?: string;
  consentimento?: string;
}

type EstadoEnvio =
  | { tipo: 'ocioso' }
  | { tipo: 'enviando' }
  | { tipo: 'sucesso'; referencia?: string }
  | { tipo: 'erro'; mensagem: string; codigo?: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function FormularioInner({
  produtoInicial = '',
  corInicial = '',
  compacto = false,
}: FormularioOrcamentoProps) {
  const searchParams = useSearchParams();
  const idPrefix = useId().replace(/:/g, '');

  const produtoParam = searchParams.get('produto') || produtoInicial;
  const corParam = searchParams.get('cor') || corInicial;

  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [tipoCliente, setTipoCliente] = useState<string>('particular');
  const [assunto, setAssunto] = useState<string>(() => {
    const existe = ASSUNTOS_ORCAMENTO.some((a) => a.value === produtoParam);
    return existe ? produtoParam : 'portas-seccionadas';
  });
  const [corSelecionada, setCorSelecionada] = useState<string>(() => {
    const existe = CORES_SECCIONADAS.some((c) => c.id === corParam);
    return existe ? corParam : '';
  });
  const [localidade, setLocalidade] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [consentimento, setConsentimento] = useState(false);
  const [websiteHoneypot, setWebsiteHoneypot] = useState('');

  const [erros, setErros] = useState<ErrosFormulario>({});
  const [estado, setEstado] = useState<EstadoEnvio>({ tipo: 'ocioso' });
  const [copiado, setCopiado] = useState(false);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (estado.tipo === 'erro' || estado.tipo === 'sucesso') {
      statusRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [estado]);

  // Ouvir alterações de cor vindas da porta seccionada interativa na mesma página
  useEffect(() => {
    function handleCorPorta(event: Event) {
      const custom = event as CustomEvent<string>;
      if (custom.detail && CORES_SECCIONADAS.some((item) => item.id === custom.detail)) {
        setAssunto('portas-seccionadas');
        setCorSelecionada(custom.detail);
      }
    }
    window.addEventListener('multipreve:cor', handleCorPorta);
    return () => window.removeEventListener('multipreve:cor', handleCorPorta);
  }, []);

  function validar(): ErrosFormulario {
    const novosErros: ErrosFormulario = {};
    if (nome.trim().length < 2) {
      novosErros.nome = 'Indique o seu nome completo.';
    }
    const telLimpo = telefone.trim();
    const emailLimpo = email.trim();
    if (!telLimpo && !emailLimpo) {
      novosErros.contacto = 'Indique pelo menos um telefone ou um endereço de e-mail para contacto.';
    }
    if (emailLimpo && !EMAIL_REGEX.test(emailLimpo)) {
      novosErros.email = 'Introduza um endereço de e-mail válido.';
    }
    if (mensagem.trim().length < 10) {
      novosErros.mensagem = 'Descreva o pedido ou as medidas aproximadas (mínimo 10 caracteres).';
    }
    if (!consentimento) {
      novosErros.consentimento =
        'Para enviar o pedido, confirme o consentimento de tratamento dos dados.';
    }
    return novosErros;
  }

  function montarTextoResumo(): string {
    const assuntoLabel =
      ASSUNTOS_ORCAMENTO.find((a) => a.value === assunto)?.label ?? assunto;
    const tipoLabel =
      TIPOS_CLIENTE.find((t) => t.value === tipoCliente)?.label ?? tipoCliente;
    const corInfo = CORES_SECCIONADAS.find((c) => c.id === corSelecionada);

    return [
      `Pedido de orçamento: ${EMPRESA.denominacao}`,
      `Nome: ${nome.trim()}`,
      `Tipo de cliente: ${tipoLabel}`,
      `Assunto: ${assuntoLabel}`,
      corInfo ? `Cor selecionada: ${corInfo.nome} (${corInfo.codigo})` : null,
      telefone.trim() ? `Telefone: ${telefone.trim()}` : null,
      email.trim() ? `E-mail: ${email.trim()}` : null,
      localidade.trim() ? `Localidade: ${localidade.trim()}` : null,
      '',
      'Mensagem:',
      mensagem.trim(),
    ]
      .filter((linha) => linha !== null)
      .join('\n');
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCopiado(false);

    const novosErros = validar();
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) {
      return;
    }

    setEstado({ tipo: 'enviando' });

    try {
      const resposta = await fetch('/api/orcamento', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: nome.trim(),
          telefone: telefone.trim(),
          email: email.trim(),
          tipoCliente,
          assunto,
          cor: assunto === 'portas-seccionadas' ? corSelecionada : '',
          localidade: localidade.trim(),
          mensagem: mensagem.trim(),
          consentimento,
          website: websiteHoneypot,
        }),
      });

      const dados = (await resposta.json().catch(() => null)) as
        | {
            ok?: boolean;
            sent?: boolean;
            error?: string;
            code?: string;
            fieldErrors?: ErrosFormulario;
          }
        | null;

      if (resposta.ok && dados?.ok && dados?.sent === true) {
        setEstado({ tipo: 'sucesso' });
        setNome('');
        setTelefone('');
        setEmail('');
        setLocalidade('');
        setMensagem('');
        setConsentimento(false);
        return;
      }

      if (dados?.fieldErrors) {
        setErros(dados.fieldErrors);
      }

      // Nunca declarar "enviado" quando o e-mail não saiu efetivamente
      setEstado({
        tipo: 'erro',
        codigo: dados?.code,
        mensagem:
          dados?.error ||
          'Não foi possível enviar o pedido automaticamente neste momento. Os seus dados mantêm-se preenchidos abaixo para contacto direto.',
      });
    } catch {
      setEstado({
        tipo: 'erro',
        codigo: 'NETWORK_ERROR',
        mensagem:
          'Ocorreu uma falha de ligação ao servidor. Os dados que escreveu mantêm-se guardados no formulário para poder ligar ou enviar por e-mail.',
      });
    }
  }

  async function copiarResumo() {
    try {
      await navigator.clipboard.writeText(montarTextoResumo());
      setCopiado(true);
    } catch {
      setCopiado(false);
    }
  }

  const corInfoAtual = CORES_SECCIONADAS.find((c) => c.id === corSelecionada);
  const mailtoFallbackHref = `mailto:${EMPRESA.email}?subject=${encodeURIComponent(
    `Pedido de orçamento: ${ASSUNTOS_ORCAMENTO.find((a) => a.value === assunto)?.label ?? 'Multipreve'}`
  )}&body=${encodeURIComponent(montarTextoResumo())}`;

  return (
    <form
      id="formulario-orcamento"
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[var(--mp-seam)] rounded-2xl p-6 sm:p-8 shadow-[0_18px_48px_-16px_rgba(11,12,13,0.12)] space-y-5"
    >
      {/* Campo oculto anti-spam (honeypot) */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Não preencher este campo</label>
        <input
          id={`${idPrefix}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteHoneypot}
          onChange={(e) => setWebsiteHoneypot(e.target.value)}
        />
      </div>

      <div ref={statusRef} className="scroll-mt-32">
        {estado.tipo === 'sucesso' && (
          <div
            role="status"
            aria-live="polite"
            className="border border-[#1E4332] bg-[#F2F7F4] p-4 rounded-[2px] text-[0.96875rem] text-[#173628]"
          >
            <p className="font-semibold">Pedido de orçamento enviado para {EMPRESA.email}.</p>
            <p className="mt-1 text-[0.9375rem]">
              A equipa da Multipreve analisará o seu pedido. Para questões urgentes, ligue para{' '}
              <a href={EMPRESA.telefoneHref} className="font-semibold underline tabular-nums">
                {EMPRESA.telefoneDisplay}
              </a>{' '}
              ({EMPRESA.telefoneNota}).
            </p>
          </div>
        )}

        {estado.tipo === 'erro' && (
          <div
            role="alert"
            aria-live="assertive"
            className="border border-[var(--mp-red)] bg-[#FDF3F3] p-4 rounded-[2px] text-[0.9375rem] text-[var(--mp-graphite)] space-y-3"
          >
            <p className="font-semibold text-[var(--mp-red)]">
              O pedido ainda não foi enviado por e-mail.
            </p>
            <p>{estado.mensagem}</p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={EMPRESA.telefoneHref}
                className="mp-btn mp-btn-primary text-[0.9375rem] tabular-nums"
              >
                Ligar · {EMPRESA.telefoneDisplay}
              </a>
              <a
                href={mailtoFallbackHref}
                className="mp-btn mp-btn-secondary text-[0.9375rem]"
              >
                Abrir no seu e-mail ({EMPRESA.email})
              </a>
              <button
                type="button"
                onClick={copiarResumo}
                className="text-[0.875rem] font-semibold text-[var(--mp-graphite)] underline underline-offset-4 px-2 py-2 cursor-pointer"
              >
                {copiado ? 'Texto copiado' : 'Copiar texto do pedido'}
              </button>
            </div>
            <p className="text-[0.8125rem] text-[var(--mp-muted)]">{EMPRESA.telefoneNota}.</p>
          </div>
        )}
      </div>

      <div className={`grid grid-cols-1 ${compacto ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-5`}>
        {/* Nome */}
        <div className="sm:col-span-2">
          <label
            htmlFor={`${idPrefix}-nome`}
            className="block text-[0.9375rem] font-semibold text-[var(--mp-graphite)] mb-1.5"
          >
            Nome <span className="text-[var(--mp-red)]" aria-hidden="true">*</span>
          </label>
          <input
            id={`${idPrefix}-nome`}
            name="nome"
            type="text"
            required
            autoComplete="name"
            maxLength={120}
            value={nome}
            onChange={(e) => {
              setNome(e.target.value);
              if (erros.nome) setErros((prev) => ({ ...prev, nome: undefined }));
            }}
            aria-invalid={Boolean(erros.nome)}
            aria-describedby={erros.nome ? `${idPrefix}-erro-nome` : undefined}
            className={`w-full px-3.5 py-2.5 border bg-white ${
              erros.nome ? 'border-[var(--mp-red)]' : 'border-[var(--mp-seam-strong)]'
            }`}
          />
          {erros.nome && (
            <p id={`${idPrefix}-erro-nome`} className="mt-1.5 text-[0.875rem] text-[var(--mp-red)]">
              {erros.nome}
            </p>
          )}
        </div>

        {/* Telefone */}
        <div>
          <label
            htmlFor={`${idPrefix}-telefone`}
            className="block text-[0.9375rem] font-semibold text-[var(--mp-graphite)] mb-1.5"
          >
            Telefone ou telemóvel
          </label>
          <input
            id={`${idPrefix}-telefone`}
            name="telefone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={30}
            value={telefone}
            onChange={(e) => {
              setTelefone(e.target.value);
              if (erros.contacto) setErros((prev) => ({ ...prev, contacto: undefined }));
            }}
            aria-invalid={Boolean(erros.contacto)}
            aria-describedby={erros.contacto ? `${idPrefix}-erro-contacto` : undefined}
            className={`w-full px-3.5 py-2.5 border bg-white tabular-nums ${
              erros.contacto ? 'border-[var(--mp-red)]' : 'border-[var(--mp-seam-strong)]'
            }`}
          />
        </div>

        {/* E-mail */}
        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="block text-[0.9375rem] font-semibold text-[var(--mp-graphite)] mb-1.5"
          >
            E-mail
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            maxLength={160}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (erros.email || erros.contacto) {
                setErros((prev) => ({ ...prev, email: undefined, contacto: undefined }));
              }
            }}
            aria-invalid={Boolean(erros.email || erros.contacto)}
            aria-describedby={
              erros.email
                ? `${idPrefix}-erro-email`
                : erros.contacto
                  ? `${idPrefix}-erro-contacto`
                  : undefined
            }
            className={`w-full px-3.5 py-2.5 border bg-white ${
              erros.email || erros.contacto
                ? 'border-[var(--mp-red)]'
                : 'border-[var(--mp-seam-strong)]'
            }`}
          />
          {erros.email && (
            <p id={`${idPrefix}-erro-email`} className="mt-1.5 text-[0.875rem] text-[var(--mp-red)]">
              {erros.email}
            </p>
          )}
        </div>

        {/* Nota / erro de contacto mínimo */}
        <div className="sm:col-span-2 -mt-2">
          {erros.contacto ? (
            <p
              id={`${idPrefix}-erro-contacto`}
              className="text-[0.875rem] text-[var(--mp-red)]"
            >
              {erros.contacto}
            </p>
          ) : (
            <p className="text-[0.8125rem] text-[var(--mp-muted)]">
              Indique pelo menos um telefone ou endereço de e-mail.
            </p>
          )}
        </div>

        {/* Tipo de cliente */}
        <div>
          <label
            htmlFor={`${idPrefix}-tipo`}
            className="block text-[0.9375rem] font-semibold text-[var(--mp-graphite)] mb-1.5"
          >
            Tipo de cliente
          </label>
          <select
            id={`${idPrefix}-tipo`}
            name="tipoCliente"
            value={tipoCliente}
            onChange={(e) => setTipoCliente(e.target.value)}
            className="w-full px-3.5 py-2.5 border border-[var(--mp-seam-strong)] bg-white"
          >
            {TIPOS_CLIENTE.map((tipo) => (
              <option key={tipo.value} value={tipo.value}>
                {tipo.label}
              </option>
            ))}
          </select>
        </div>

        {/* Localidade */}
        <div>
          <label
            htmlFor={`${idPrefix}-localidade`}
            className="block text-[0.9375rem] font-semibold text-[var(--mp-graphite)] mb-1.5"
          >
            Localidade
          </label>
          <input
            id={`${idPrefix}-localidade`}
            name="localidade"
            type="text"
            autoComplete="address-level2"
            maxLength={100}
            placeholder="Ex.: Braga, Guimarães, Barcelos"
            value={localidade}
            onChange={(e) => setLocalidade(e.target.value)}
            className="w-full px-3.5 py-2.5 border border-[var(--mp-seam-strong)] bg-white placeholder:text-[#7c7a77]"
          />
        </div>

        {/* Assunto */}
        <div className="sm:col-span-2">
          <label
            htmlFor={`${idPrefix}-assunto`}
            className="block text-[0.9375rem] font-semibold text-[var(--mp-graphite)] mb-1.5"
          >
            Assunto
          </label>
          <select
            id={`${idPrefix}-assunto`}
            name="assunto"
            value={assunto}
            onChange={(e) => setAssunto(e.target.value)}
            className="w-full px-3.5 py-2.5 border border-[var(--mp-seam-strong)] bg-white"
          >
            {ASSUNTOS_ORCAMENTO.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        {/* Cor selecionada (mostrada quando o assunto é Portas Seccionadas) */}
        {assunto === 'portas-seccionadas' && (
          <div className="sm:col-span-2">
            <label
              htmlFor={`${idPrefix}-cor`}
              className="block text-[0.9375rem] font-semibold text-[var(--mp-graphite)] mb-1.5"
            >
              Cor pretendida (opcional)
            </label>
            <div className="flex items-center gap-3">
              <select
                id={`${idPrefix}-cor`}
                name="cor"
                value={corSelecionada}
                onChange={(e) => setCorSelecionada(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-[var(--mp-seam-strong)] bg-white"
              >
                <option value="">Ainda por definir</option>
                {CORES_SECCIONADAS.map((cor) => (
                  <option key={cor.id} value={cor.id}>
                    {cor.nome} ({cor.codigo})
                  </option>
                ))}
              </select>
              {corInfoAtual && (
                <span
                  aria-hidden="true"
                  className="shrink-0 w-10 h-10 rounded-[2px] border border-black/20"
                  style={{ backgroundColor: corInfoAtual.hex }}
                  title={`${corInfoAtual.nome} (${corInfoAtual.codigo})`}
                />
              )}
            </div>
          </div>
        )}

        {/* Mensagem */}
        <div className="sm:col-span-2">
          <label
            htmlFor={`${idPrefix}-mensagem`}
            className="block text-[0.9375rem] font-semibold text-[var(--mp-graphite)] mb-1.5"
          >
            Mensagem <span className="text-[var(--mp-red)]" aria-hidden="true">*</span>
          </label>
          <textarea
            id={`${idPrefix}-mensagem`}
            name="mensagem"
            rows={4}
            required
            maxLength={2500}
            placeholder="Indique o que pretende, medidas aproximadas do vão ou o problema observado."
            value={mensagem}
            onChange={(e) => {
              setMensagem(e.target.value);
              if (erros.mensagem) setErros((prev) => ({ ...prev, mensagem: undefined }));
            }}
            aria-invalid={Boolean(erros.mensagem)}
            aria-describedby={erros.mensagem ? `${idPrefix}-erro-mensagem` : undefined}
            className={`w-full px-3.5 py-2.5 border bg-white placeholder:text-[#7c7a77] resize-y ${
              erros.mensagem ? 'border-[var(--mp-red)]' : 'border-[var(--mp-seam-strong)]'
            }`}
          />
          {erros.mensagem && (
            <p
              id={`${idPrefix}-erro-mensagem`}
              className="mt-1.5 text-[0.875rem] text-[var(--mp-red)]"
            >
              {erros.mensagem}
            </p>
          )}
        </div>
      </div>

      {/* Consentimento RGPD (não pré-marcado) */}
      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            name="consentimento"
            checked={consentimento}
            onChange={(e) => {
              setConsentimento(e.target.checked);
              if (erros.consentimento) {
                setErros((prev) => ({ ...prev, consentimento: undefined }));
              }
            }}
            aria-invalid={Boolean(erros.consentimento)}
            aria-describedby={erros.consentimento ? `${idPrefix}-erro-consentimento` : undefined}
            className="mt-1 w-5 h-5 shrink-0 accent-[var(--mp-red)] cursor-pointer"
          />
          <span className="text-[0.875rem] text-[var(--mp-muted)] leading-relaxed">
            Autorizo o tratamento dos dados fornecidos para resposta a este pedido de contacto ou
            orçamento, conforme a{' '}
            <Link
              href="/politica-de-privacidade"
              className="text-[var(--mp-graphite)] font-medium underline underline-offset-4 hover:text-[var(--mp-red)]"
            >
              política de privacidade
            </Link>
            .
          </span>
        </label>
        {erros.consentimento && (
          <p
            id={`${idPrefix}-erro-consentimento`}
            className="mt-1.5 text-[0.875rem] text-[var(--mp-red)]"
          >
            {erros.consentimento}
          </p>
        )}
      </div>

      {/* Zona do botão de envio (observada pela MobileActionBar para nunca ficar tapada) */}
      <div
        data-form-submit-zone
        className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
      >
        <button
          type="submit"
          disabled={estado.tipo === 'enviando'}
          className="mp-btn mp-btn-primary w-full sm:w-auto px-7"
        >
          {estado.tipo === 'enviando' ? 'A enviar pedido…' : 'Enviar pedido de orçamento'}
        </button>
        <p className="text-[0.8125rem] text-[var(--mp-muted)]">
          Campos com <span className="text-[var(--mp-red)]">*</span> são obrigatórios.
        </p>
      </div>
    </form>
  );
}

export function FormularioOrcamento(props: FormularioOrcamentoProps) {
  return (
    <Suspense
      fallback={
        <div className="bg-white border border-[var(--mp-seam)] rounded-[2px] p-8 text-[var(--mp-muted)]">
          A carregar formulário de orçamento…
        </div>
      }
    >
      <FormularioInner {...props} />
    </Suspense>
  );
}
