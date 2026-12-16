# Pendências para entrega final — Multipreve

Lista de elementos a confirmar ou fornecer pelo cliente (**Joel Gomes / Multipreve – Prevenção e Segurança, Lda**) antes ou logo após a publicação em produção. Nada destes pontos foi inventado no site.

## 1. Identidade visual e fotografia

- [ ] **Logotipo em vetor (SVG, EPS ou PDF vetorial):** o site utiliza atualmente versões PNG com fundo transparente (`multipreve-logo.png` e `multipreve-logo-dark.png`, 150 × 64 px, extraídas e desmatizadas do ficheiro original `templatemo_logo.gif` sem fundo branco), isoladas no componente `src/components/BrandLogo.tsx`. Assim que o vetor oficial for enviado, basta substituir nesse único componente.
- [ ] **Fotografias e vídeo reais de obras executadas pela Multipreve:** o site utiliza atualmente 12 fotografias arquitetónicas ilustrativas geradas por IA (`/images/studio/*`) e um vídeo showreel de abertura (`/videos/multipreve-hero.mp4`) para representar cada linha de produto com qualidade editorial. Assim que a Multipreve enviar fotografias e/ou vídeo de obras reais executadas em Braga e região, basta substituir os ficheiros correspondentes.
- [ ] **Autorização para utilização de imagens das marcas representadas:** caso se venham a publicar fotografias oficiais dos fabricantes Dierre, Ninz, Geze, Sommer e Genius (Faac Group), confirmar autorização comercial.

## 2. Contactos, horários e operação

- [ ] **Horário de funcionamento:** não existe horário confirmado no site atual; se pretender publicar horário de atendimento nas instalações em Nogueira, Braga, enviar dias e horas exatos.
- [ ] **Telemóvel ou WhatsApp comercial/assistência:** confirmar se pretendem divulgar número de telemóvel ou canal WhatsApp além do telefone fixo `253 687 060`.
- [ ] **Confirmação do número de Fax e telefone secundário:** o site atual refere `Fax: 253 687 061/2` e alguns PDFs antigos mencionam `253 687 060/1`. No site novo constam os dados do briefing (`Tel. 253 687 060` e `Fax 253 687 062`). Confirmar se o segundo número continua ativo.
- [ ] **Área geográfica de atuação:** confirmar se atendem apenas distrito de Braga, Minho, Norte de Portugal ou todo o país (atualmente o site refere Braga conforme o briefing, sem inventar raio de quilómetros).
- [ ] **Prazos de resposta e condições de garantia:** não foram publicados prazos nem garantias por não constarem no material oficial.

## 3. Registos legais e documentação técnica

- [ ] **Validade atual dos registos:** confirmar se os números **IMPIC 106785 PUB**, **ANPC n.º 378** (atual ANEPC) e a adesão **"Portugal Sou Eu"** continuam ativos e sem alterações de número ou designação.
- [ ] **Atualização dos catálogos antigos (2014–2015 e anteriores):**
  - `geze-sistemas-portas.pdf` (apresentação corporativa antiga em inglês de 2004, com 299 páginas e 9 MB) — recomendável substituir por catálogo atual em português de portas automáticas de vidro Geze.
  - `ninz-proget-corta-fogo.pdf` (catálogo em inglês com classes REI 60 / REI 120 segundo UNI 9723 / EN 1634-1) — confirmar se existem fichas atuais com classificação europeia EI2 60 / EI2 120.
  - Fichas `genius-*` (em italiano/inglês) e `sommer-*` — confirmar se todos os modelos listados (`Sprint`, `Marathon`, `Twist`, `Duo Vision`, `Style Kit`, `Falcon`, `Linear`, `Milord Kit`, `Elite`, `Trigon`) continuam em comercialização ou se existem modelos substitutos.
- [ ] **Entidade RAL / RAL de resolução alternativa de litígios (RAL):** confirmar se a Multipreve indica alguma entidade específica de Resolução Alternativa de Litígios de Consumo (ex.: CIAB — Tribunal Arbitral de Consumo em Braga) para incluir no rodapé.

## 4. Publicação e envio real de e-mail

- [ ] **Configurar credenciais de envio de e-mail no servidor de produção:** preencher `.env.local` (ou variáveis de ambiente do alojamento) com `RESEND_API_KEY` + `RESEND_FROM` (com domínio `multipreve.pt` verificado na Resend) **ou** credenciais SMTP (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`), seguindo `.env.example`. Enquanto não estiver configurado, o formulário preserva os dados escritos pelo visitante e orienta para ligação telefónica ou abertura direta no cliente de e-mail — nunca fingindo sucesso.
- [ ] **Verificar redirecionamentos 301 em produção:** confirmar que o servidor onde o Next.js for alojado serve os redirecionamentos definidos em `next.config.ts` (`/index.html` → `/`, `/index1.html` → `/catalogos`, `/docs/*.pdf` e `/catalogos/Automatismos*.pdf`).
