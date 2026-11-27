# Portfólio — Vinicius Santos

Portfólio pessoal de **Vinicius Santos**, desenvolvedor Web & Backend focado em ERPs, PDVs, APIs REST, integrações fiscais (NFC-e, NFS-e), TEF e impressão térmica.

---

## 🛠️ Tecnologias

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router, `output: "standalone"`)
- **UI:** [React 19](https://react.dev/) & CSS3 customizado
- **Linguagem:** [TypeScript 5](https://www.typescriptlang.org/)
- **Containerização:** Docker & Docker Compose (`node:22-alpine`)

---

## 📁 Estrutura do Projeto

```text
├── app/
│   ├── globals.css       # Estilos globais
│   ├── icon.svg          # Ícone da aplicação
│   ├── layout.tsx        # Layout raiz e fontes (Anybody, Instrument Sans, IBM Plex Mono)
│   └── page.tsx          # Página principal
├── components/
│   ├── Contact.tsx       # Seção de contato
│   ├── ProjectGrid.tsx   # Grade de projetos
│   ├── Receipt.tsx       # Componente visual estilo cupom fiscal
│   └── StackKeypad.tsx   # Teclado interativo da stack
├── data/
│   └── portfolio.ts      # Dados de projetos, stack, estatísticas e trajetória
├── Dockerfile            # Build multi-stage otimizado (standalone)
├── docker-compose.yml    # Execução padrão em container
├── docker-compose.dev.yml  # Ambiente de desenvolvimento com hot reload
├── docker-compose.prod.yml # Produção com proxy reverso (Nginx / Let's Encrypt)
└── .env.example          # Variáveis de ambiente de exemplo
```

---

## 🚀 Como Executar

### Desenvolvimento Local (Node.js)

Pré-requisitos: Node.js 22+ e npm.

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:3000`.

### Build de Produção (Node.js)

```bash
npm run build
npm run start
```

---

## 🐳 Executando com Docker

Copie o arquivo de exemplo de variáveis de ambiente antes de subir os containers:

```bash
cp .env.example .env
```

### Desenvolvimento (com hot reload)

```bash
docker compose -f docker-compose.dev.yml up --build
```

Disponível por padrão na porta `3001` (`http://localhost:3001`), configurável via `PORT` no `.env`.

### Local / Build Standalone

```bash
docker compose up -d --build
```

Disponível por padrão na porta `3000` (`http://localhost:3000`).

### Produção (Nginx Proxy Reverso)

Requer a rede externa `viasolutions` criada previamente e as variáveis `VIRTUAL_HOST` e `LETSENCRYPT_HOST` configuradas no `.env`:

```bash
docker compose -f docker-compose.prod.yml up -d --build
```

---

## ⚙️ Variáveis de Ambiente

Veja [`.env.example`](.env.example):

| Variável | Descrição | Padrão |
| :--- | :--- | :--- |
| `PORT` | Porta exposta no host | `3000` (ou `3001` no dev) |
| `VIRTUAL_HOST` | Domínio para o Nginx Proxy Reverso (produção) | `portifolio.viasolutions.com.br` |
| `LETSENCRYPT_HOST` | Domínio para certificado SSL (produção) | `portifolio.viasolutions.com.br` |
