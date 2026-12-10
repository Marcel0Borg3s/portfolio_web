# Instruções para um agente de IA montar este frontend

Objetivo: deixar este frontend rodando na máquina do usuário, consumindo o backend do
portfolio.ia, sem trocar a stack (React 19, Vite, TypeScript, Tailwind 4) nem fixar conteúdo no
código.

## Antes de começar

- O backend precisa estar no ar. URL padrão: `http://127.0.0.1:8010`.
- A origem `http://localhost:5173` já está liberada no CORS do Django. Outra porta exige
  `DJANGO_CORS_ORIGINS` no `.env` do backend.
- Node 20 ou superior.

## Passo a passo

1. `npm install`
2. `cp .env.example .env` e ajuste `VITE_API_URL` se o backend estiver em outra porta ou host.
3. `npm run dev` (porta 5173, `strictPort`).
4. Abra `http://localhost:5173` e confirme que o payload chegou.
5. `npm run lint` e `npm run build`.

## Critérios de pronto

- A página mostra nome, cargo, contatos, os CTAs do currículo e as seções vindas da API.
- O chat fica fixo à direita no desktop, grudado no topo ao rolar, e vira barra inferior abaixo de
  1024px.
- Uma pergunta enviada pelo chat volta com resposta e chips de fonte.
- O tema escuro é o padrão e o toggle do cabeçalho alterna e persiste.
- Sem erro no console, sem overflow horizontal em 390px de largura.

## Regras

- Nada de conteúdo do candidato no JSX: vem tudo da API. Textos de interface ficam em
  `src/config/site.ts`.
- Cores só pelos tokens de `src/index.css`; contraste mínimo AA (4,5:1) em texto normal.
- O grid que envolve o chat não pode ter `lg:items-start`, senão a coluna encolhe e o `sticky` não
  gruda.
- Não versione `.env`, `dist/` e `node_modules/`.
- Se mudar o contrato consumido (campos, estados), atualize o README e o `docs/api-frontend.md` do
  backend.
