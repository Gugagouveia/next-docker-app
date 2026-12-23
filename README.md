This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## 🐳 Docker

### Build da imagem

```bash
docker build -t next-docker-app .
```

### Executar container

```bash
docker run -d -p 3000:3000 --name next-app next-docker-app
```

### Parar e remover container

```bash
docker stop next-app && docker rm next-app
```

### Visualizar logs

```bash
docker logs next-app
```

## 💻 Desenvolvimento Local

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Portfólio

A versão 2.0 foi reconstruída em torno do conceito **Engenharia em movimento**, com navegação flutuante, trajetória interativa, explorador de tecnologias e Connection Lab. Consulte [o relatório do redesign](docs/redesign-v2.md) para decisões, arquivos, execução e evidências de validação.

- Use `Ctrl+K` (ou `⌘K` no macOS) para abrir a navegação rápida.
- O seletor no cabeçalho alterna idioma e tema claro/escuro.
- Os currículos em PDF ficam disponíveis na seção de contato.
- O currículo em português é o PDF original; para regenerar a tradução em inglês após atualizar o conteúdo, execute `npm run cv:generate`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
