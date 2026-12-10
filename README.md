# Portfólio com IA, frontend

Este é o frontend do [portfolio.ia](https://github.com/Marcel0Borg3s/portfolio.ia): um currículo que
se apresenta sozinho. O recrutador abre a página, lê o currículo, baixa o arquivo se quiser, e pode
perguntar a qualquer momento para um assistente que responde apenas com base no currículo, citando
de onde tirou cada informação.

Não é um chatbot genérico: o índice é montado com o CV do candidato e com as seções do perfil, e o
assistente recusa quando a resposta não está lá, em vez de inventar.

![Prévia no desktop](docs/preview-desktop.png)

![Prévia no celular](docs/preview-mobile.png)

Stack: React 19, Vite, TypeScript e Tailwind CSS 4.

## O que a tela faz

- Lê `GET /api/v1/portfolio/` uma vez e renderiza perfil, seções, currículo e estado do assistente.
- O chat fica fixo na coluna da direita no desktop e acompanha a rolagem; abaixo de 1024px ele
  vira a barra do assistente na parte de baixo da tela, que pode ser dispensada.
- Botões de ver (abre o arquivo inline) e baixar o currículo, no topo, no card do arquivo e no
  cabeçalho.
- Sugestões de pergunta, resposta aparecendo como se estivesse digitando e chips de fonte por
  resposta.
- Ordem de interesse: as seções usam o campo `priority` da API (maior primeiro), configurável no
  admin do Django, sem mexer no front.
- Tema escuro por padrão, claro no toggle do cabeçalho.
- Trata carregando, API fora do ar, índice não construído, IA sem chave e recusa fora do escopo.
- A conversa continua ao recarregar a página (`sessionStorage` + `session_id`).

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

## Personalizar para outro candidato

Você não precisa tocar em componente para trocar de candidato: o conteúdo inteiro vem da API.

1. Textos do assistente e rótulos: `src/config/site.ts` (nome, saudação, sugestões, títulos).
2. Cores: `src/index.css`, bloco `@theme` (`--color-accent`, `--color-accent-strong`,
   `--color-accent-soft`) e o ajuste do tema escuro logo abaixo.
3. Fontes: `src/index.css` (`--font-display`, `--font-sans`) e o `<link>` em `index.html`.
4. Personagem: `src/components/Assistant.tsx` desenha o rosto em CSS e SVG, então ele acompanha a
   cor de destaque. Para usar uma ilustração própria, substitua o componente.

## Estrutura

```
src/
  api/client.ts            fetch tipado e ApiError
  config/site.ts           marca, textos e sugestões (o que se personaliza)
  hooks/usePortfolio.ts    carga inicial do payload
  hooks/useChat.ts         sessão, mensagens, digitação, reset
  hooks/useTheme.ts        tema claro e escuro persistido
  components/
    Hero.tsx               identidade e ações do currículo
    ChatPanel.tsx          conversa completa (coluna fixa e celular)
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

## Montagem assistida por IA

Este repositório traz um [AGENTS.md](AGENTS.md) com o passo a passo para um agente de código subir
o front. Se você usa um assistente de IA no terminal, basta pedir:

```
Leia o AGENTS.md deste repositório e suba o frontend na minha máquina seguindo o passo a passo.
O backend do portfolio.ia já está rodando em http://127.0.0.1:8010.
```

## Deploy

### Docker (recomendado)

O repositório traz `Dockerfile` (build do Vite + nginx) e `docker-compose.yml`. Ele entra na rede externa `portfolio`, criada pelo compose do backend, e chama a API pelo próprio nginx, na mesma origem, então não precisa de CORS.

    # no repositório do backend, uma vez:
    docker compose up -d --build
    # neste repositório:
    docker compose up -d --build

O front responde em `http://localhost:8081` (ajuste `WEB_PORT`) e acessa `/api/...` e `/media/...` pelo proxy. O build usa `VITE_API_URL` vazio de propósito: as chamadas ficam relativas.

### Estático

`npm run build` gera `dist/`, que é estático. Servindo sem Docker, ajuste:

- `VITE_API_URL` apontando para o domínio da API (defina antes do build);
- `DJANGO_CORS_ORIGINS` no backend com a origem do frontend;
- se o front for servido do mesmo domínio, `DJANGO_CSRF_TRUSTED_ORIGINS` também.

Os headers e a CSP do nginx estão em [deploy/nginx.conf](deploy/nginx.conf), com a explicação no backend em `docs/seguranca.md`.

