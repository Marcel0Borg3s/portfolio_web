# Portfólio com IA, frontend

Frontend do [portfolio.ia](https://github.com/Marcel0Borg3s/portfolio.ia): mostra o currículo do
candidato, deixa visualizar e baixar o arquivo, e coloca o assistente de IA em destaque, como um
personagem que responde sobre o currículo com citação de fonte.

Stack: React 19, Vite, TypeScript e Tailwind CSS 4.

## Rodar

Backend primeiro (projeto separado):

```
cd ~/projects/HAVYA/portf_mb
uv run python manage.py runserver 127.0.0.1:8010
```

Depois o frontend:

```
npm install
cp .env.example .env
npm run dev
```

Abre em <http://localhost:5173>. A URL da API vem de `VITE_API_URL`; sem `.env`, o padrão é
`http://127.0.0.1:8010`. Essas origens já estão liberadas no CORS do Django.

Build de produção:

```
npm run build
npm run preview
```

## O que a tela faz

- Lê `GET /api/v1/portfolio/` uma vez e renderiza perfil, seções, currículo e estado do assistente.
- O chat fica fixo na coluna da direita no desktop e acompanha a rolagem; abaixo de 1024px ele
  vira a barra do assistente na parte de baixo da tela.
- Botões de ver (abre o arquivo inline) e baixar o currículo, no topo, no card do arquivo e no
  cabeçalho.
- Sugestões de pergunta e resposta aparecendo como se estivesse digitando.
- Ordem de interesse: as seções usam o campo `priority` da API (maior primeiro), configurável no
  admin do Django, sem mexer no front.
- Trata carregando, API fora do ar, índice não construído, IA sem chave e recusa de pergunta fora
  do escopo.
- A conversa continua ao recarregar a página (`sessionStorage` + `session_id`).

## Personalizar para outro candidato

1. Textos do assistente e rótulos: `src/config/site.ts` (nome, saudação, sugestões, títulos).
2. Cores: `src/index.css`, bloco `@theme` (`--color-accent`, `--color-accent-strong`,
   `--color-accent-soft`) e o ajuste do tema escuro logo abaixo.
3. Fontes: `src/index.css` (`--font-display`, `--font-sans`) e o `<link>` em `index.html`.
4. Conteúdo: nada aqui é fixo, tudo vem da API. Trocar o currículo é trocar o arquivo e as seções no
   admin do Django.

O personagem é desenhado em CSS em `src/components/Assistant.tsx`, sem imagem externa, então ele
acompanha a cor de destaque. Para usar uma ilustração própria, basta substituir o componente.

## Estrutura

```
src/
  api/client.ts            fetch tipado e ApiError
  config/site.ts           marca, textos e sugestões (o que se personaliza)
  hooks/usePortfolio.ts    carga inicial do payload
  hooks/useChat.ts         sessão, mensagens, digitação, reset
  hooks/useTheme.ts        tema claro e escuro persistido
  components/
    Hero.tsx               identidade, ações do currículo e chat
    ChatPanel.tsx          conversa completa (hero e celular)
    ChatDock.tsx           atalho fixo do assistente no celular
    Assistant.tsx          personagem
    PortfolioSections.tsx  experiências, formação, competências, projetos, certificações
    CVCard.tsx             arquivo do currículo
    States.tsx             carregando, erro, vazio, avisos de índice e IA
    Header.tsx             navegação, tema e acesso ao currículo
```

## Contrato da API

O backend documenta tudo em `/api/docs/` e o handoff campo por campo está em
`portf_mb/docs/api-frontend.md`. Para gerar tipos a partir do schema:

```
npx openapi-typescript http://127.0.0.1:8010/api/schema/ -o src/types/api.d.ts
```

## Deploy

`npm run build` gera `dist/`, que é estático. No servidor, sirva o `dist/` e ajuste:

- `VITE_API_URL` apontando para o domínio da API (defina antes do build);
- `DJANGO_CORS_ORIGINS` no backend com a origem do frontend;
- se o front for servido do mesmo domínio, `DJANGO_CSRF_TRUSTED_ORIGINS` também.
