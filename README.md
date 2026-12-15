# Clínica Itamed — Homepage Institucional

> **Cuidar bem é a nossa especialidade.**
> Saúde de verdade, a poucos passos de você, no coração de Itanhaém.

Experiência web institucional e responsiva da **Clínica Itamed** (Centro, Itanhaém/SP), construída em **React 19 + TypeScript + Tailwind CSS v4 + Express**, pensada para funcionar com fluidez no celular e no computador, conectando o paciente ao agendamento pelo WhatsApp, à retirada online de resultados e ao envio de currículos.

---

## Arquitetura de Cenas

| Seção | Headline de campanha | Apoio |
| :--- | :--- | :--- |
| **Hero** | Sua saúde merece mais que pressa. | Consultas, exames e fisioterapia em um só lugar, no Centro de Itanhaém (com foto real da fachada e atalhos para **Solicitar agendamento** e **Retirar resultado**). |
| **01 — Especialidades** | Nove especialidades. Um só cuidado. | Cards azuis interativos que expandem suavemente no próprio local explicando o que cada especialidade trata. |
| **02 — Exames & Fisioterapia** | Diagnóstico e recuperação sob o mesmo teto. | Ultrassom e Fisioterapia Motora (agendáveis) + RX Diversos e Exames Laboratoriais (ordem de chegada), com suporte direto no WhatsApp (**Dúvidas? Fale com o nosso time!**). |
| **03 — Resultados de Exames** | Retire seus resultados com praticidade. | Formulário integrado ao portal oficial Worklab (acesso exclusivo **Paciente**, com botão **Enviar** ativado em azul ao preencher chave e senha) e orientações para retirada presencial. |
| **04 — Planinho Fidelidade** | Cuidar da família cabe no bolso. | `R$ 40,00` mensais com contagem animada, até 4 dependentes sem custo adicional e adesão direta pelo WhatsApp. |
| **05 — Localização** | Pertinho de você. | Rua Expedicionário Poitena, Nº 68 — Centro, tabela semanal com destaque automático do dia atual (**Hoje**), cópia rápida de endereço/telefone e mapa interativo via Google Maps Platform. |
| **06 — Agendamento** | Seu próximo passo começa aqui. | Chamada final para agendamento rápido em menos de um minuto. |
| **Fale conosco & Rodapé** | Contato direto e institucional | Faixa superior **Fale conosco** (Telefone Fixo e WhatsApp), colunas de navegação, **Trabalhe conosco** (**Corpo clínico** e **Equipe e atendimento**) e links sociais (**@itamed_clinica** e **WhatsApp**). |

---

## Funcionalidades Principais

- **Agendamento Rápido via WhatsApp:** modal responsivo (em formato de gaveta inferior no celular) com **Nome do paciente**, **Idade**, **Especialidade** e **Convênio** em ordem alfabética (`Amil`, `BlueMed (Alvorecer)`, `Fundação Cesp`, `Sabesprev`, `Santa Saúde (Santa Casa)`, `Sul América`, além de `Planinho Fidelidade Itamed` e `Particular`), abrindo a mensagem pronta diretamente no WhatsApp da clínica `(13) 99708-4743`.
- **Especialidades (9 áreas):** Clínica Geral, Ortopedia, Endocrinologia, Gastroenterologia, Proctologia, Dermatologia, Neurologia, Ginecologia e Psiquiatria.
- **Exames & Fisioterapia:**
  - **Ultrassom** (com agendamento · 20% off no Planinho): Transvaginal, Pélvica, Renal, Vias urinárias, Próstata, Ombro, Joelho, Abdome Total e Mamas.
  - **RX Diversos** (ordem de chegada): Segunda, Terça e Quinta, das 10:30 às 12:00.
  - **Exames Laboratoriais** (ordem de chegada): Segunda à Sexta, das 08:00 às 11:00.
  - **Fisioterapia Motora** (com agendamento): atendimento exclusivo para adultos.
- **Resultados Online (Worklab):** envio direto para `https://portal.worklabweb.com.br/resultados-on-line/024` restrito ao perfil **Paciente**, com botão azul ao preencher os dados e visualização de senha.
- **Planinho Fidelidade Itamed (`R$ 40,00` mensais):** até 50% de desconto em consultas, até 4 dependentes gratuitos (apenas o titular paga), até 50% em exames e 20% em ultrassom, sem juros em prestações em atraso (pagamentos em dia garantem os descontos).
- **Trabalhe Conosco (`/api/careers`):** modal com abas **Corpo clínico** (com CRM e especialidade) e **Equipe e atendimento**, com upload validado em memória de currículos em **PDF ou Word** (`.pdf`, `.doc`, `.docx`, máx. 5 MB) encaminhados para `clinicaitamed@uol.com.br` via SMTP (`nodemailer`) e fallback automático por `mailto:` caso o SMTP ainda não esteja configurado.

---

## Direção de Arte e Responsividade

- **Paleta:** Azul Profundo (`#102D4C`), Azul Institucional (`#236A9B`), Azul Claro (`#78A9C9`), Cinza (`#E9EEF2`) e Branco (`#FFFFFF`).
- **Tipografia:** `Be Vietnam Pro` (títulos), `Plus Jakarta Sans` (interface e leitura) e `Spline Sans Mono` (rótulos técnicos e horários tabulares).
- **Mobile-first:** botão **Agendar** sempre acessível na barra superior no celular, campos de formulário com `16px` (sem zoom automático no iOS), modais com rolagem interna segura para teclado virtual, mapa cooperativo e suporte a `prefers-reduced-motion`.

---

## Contato e Unidade

- **Endereço:** Rua Expedicionário Poitena, Nº 68 — Centro, Itanhaém/SP · CEP: 11740-078
- **Horário:** Segunda a Sexta-feira, das 08:00 às 17:00 (Sábado e Domingo: Fechado)
- **Telefone Fixo:** `(13) 3421-3131`
- **WhatsApp (Somente mensagens):** `(13) 99708-4743`
- **E-mail:** `clinicaitamed@uol.com.br`
- **Instagram:** `@itamed_clinica`

---

## Tecnologias & Execução Local

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Motion (`motion/react`), Lucide React, `@vis.gl/react-google-maps`
- **Backend:** Express, Multer (armazenamento em memória + validação de assinatura de arquivo) e Nodemailer

### Variáveis de ambiente (`.env`)

```env
VITE_GOOGLE_MAPS_API_KEY="SUA_CHAVE_GOOGLE_MAPS"

# Envio automático de currículos (Trabalhe Conosco)
SMTP_HOST="smtps.uol.com.br"
SMTP_PORT="465"
SMTP_USER="clinicaitamed@uol.com.br"
SMTP_PASS="SUA_SENHA_SMTP"
SMTP_FROM="clinicaitamed@uol.com.br"
CAREERS_RECIPIENT_EMAIL="clinicaitamed@uol.com.br"
```

### Comandos

```bash
npm install
npm run dev
npm run lint
npm run build
```
