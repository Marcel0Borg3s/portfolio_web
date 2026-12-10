import type { ApiError } from '../api/client'
import { API_URL } from '../api/client'
import type { AssistantState, KnowledgeState } from '../types/portfolio'

export function LoadingState() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6" aria-busy="true" aria-label="Carregando portfólio">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.02fr]">
        <div className="space-y-4">
          <div className="h-3 w-40 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
          <div className="h-12 w-3/4 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
          <div className="h-4 w-2/3 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
          <div className="h-24 w-full animate-pulse rounded-xl bg-stone-200 dark:bg-stone-800" />
        </div>
        <div className="h-[32rem] animate-pulse rounded-2xl bg-stone-200 dark:bg-stone-800" />
      </div>
    </div>
  )
}

export function ErrorState({ error, onRetry }: { error: ApiError; onRetry: () => void }) {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <p className="eyebrow">falha de conexão</p>
      <h1 className="mt-2 text-3xl">Não consegui carregar o portfólio</h1>
      <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
        {error.message}
      </p>
      <p className="mt-2 font-mono text-xs text-stone-500">
        API: {API_URL} · código {error.status || 'sem resposta'}
        {error.code ? ` · ${error.code}` : ''}
      </p>
      <div className="mt-6 flex justify-center gap-2">
        <button type="button" className="btn-primary" onClick={onRetry}>
          Tentar de novo
        </button>
        {error.status === 0 && (
          <code className="rounded-lg border border-stone-300 px-3 py-2 text-xs dark:border-stone-700">
            uv run python manage.py runserver 127.0.0.1:8010
          </code>
        )}
      </div>
    </div>
  )
}

export function EmptyPortfolio() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <p className="eyebrow">primeiro passo</p>
      <h1 className="mt-2 text-3xl">Nenhum perfil cadastrado ainda</h1>
      <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
        Cadastre o perfil e anexe o currículo no admin do Django. Depois rode a indexação para o
        assistente passar a responder.
      </p>
      <div className="mt-6 grid gap-2 text-left text-sm">
        <code className="rounded-lg border border-stone-300 px-3 py-2 dark:border-stone-700">
          cd portf_mb &amp;&amp; uv run python manage.py createsuperuser
        </code>
        <code className="rounded-lg border border-stone-300 px-3 py-2 dark:border-stone-700">
          uv run python manage.py knowledge_reindex
        </code>
      </div>
    </div>
  )
}

function Notice({
  tone,
  title,
  children,
}: {
  tone: 'amber' | 'red' | 'blue'
  title: string
  children: string
}) {
  const styles = {
    amber: 'border-amber-400/40 bg-amber-400/10 text-amber-800 dark:text-amber-200',
    red: 'border-red-400/40 bg-red-500/10 text-red-700 dark:text-red-200',
    blue: 'border-sky-400/40 bg-sky-500/10 text-sky-800 dark:text-sky-200',
  } as const

  return (
    <div className={`rounded-xl border px-4 py-3 text-sm ${styles[tone]}`} role="status">
      <p className="font-medium">{title}</p>
      <p className="mt-1 text-xs leading-relaxed opacity-90">{children}</p>
    </div>
  )
}

export function StatusBanners({
  knowledge,
  assistant,
}: {
  knowledge: KnowledgeState
  assistant: AssistantState
}) {
  const notices = []

  if (!assistant.configured) {
    notices.push(
      <Notice key="ai" tone="red" title="Assistente sem chave de IA">
        O backend não tem AI_API_KEY configurada. O chat fica desativado até a chave existir.
      </Notice>,
    )
  }

  if (!knowledge.indexed) {
    notices.push(
      <Notice key="index" tone="amber" title="Base de conhecimento em construção">
        O currículo ainda não foi indexado. Rode knowledge_reindex no backend para liberar as
        respostas.
      </Notice>,
    )
  } else if (knowledge.stale) {
    notices.push(
      <Notice key="stale" tone="blue" title="Conteúdo mais novo que o índice">
        O currículo ou as seções mudaram depois da última indexação. Rode knowledge_reindex para
        atualizar as respostas.
      </Notice>,
    )
  }

  if (notices.length === 0) return null

  return <div className="mx-auto mt-6 max-w-6xl space-y-2 px-4 sm:px-6">{notices}</div>
}
