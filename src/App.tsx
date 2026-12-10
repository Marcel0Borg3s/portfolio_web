import { API_URL } from './api/client'
import { ChatDock } from './components/ChatDock'
import { CVCard } from './components/CVCard'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { PortfolioSections } from './components/PortfolioSections'
import { EmptyPortfolio, ErrorState, LoadingState, StatusBanners } from './components/States'
import { siteConfig } from './config/site'
import { useChat } from './hooks/useChat'
import { usePortfolio } from './hooks/usePortfolio'
import { useTheme } from './hooks/useTheme'
import { parseIdentity } from './lib/identity'

export default function App() {
  const { theme, toggle } = useTheme()
  const { data, error, loading, reload } = usePortfolio()
  const chat = useChat()

  const profile = data?.candidate.profile ?? null
  const identity = profile
    ? parseIdentity(profile.personal_data)
    : { name: siteConfig.title, role: '', contacts: '' }
  const firstName = identity.name.split(' ')[0]
  const hasSections = data
    ? Object.values(data.sections).some((items) => items.length > 0)
    : false
  const empty = data !== null && profile === null && !hasSections

  return (
    <div id="topo" className="min-h-dvh pb-24 lg:pb-0">
      <Header
        cv={data?.candidate.cv ?? null}
        theme={theme}
        onToggleTheme={toggle}
        brand={identity.name}
      />

      <main>
        {loading && <LoadingState />}

        {!loading && error && <ErrorState error={error} onRetry={() => void reload()} />}

        {!loading && !error && data && empty && <EmptyPortfolio />}

        {!loading && !error && data && !empty && (
          <>
            <Hero profile={profile} portfolio={data} assistant={data.assistant} chat={chat} />

            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <StatusBanners knowledge={data.knowledge} assistant={data.assistant} />
              <PortfolioSections portfolio={data} />
              <CVCard cv={data.candidate.cv} updatedAt={profile?.cv_updated_at ?? null} />
            </div>
          </>
        )}
      </main>

      <footer className="border-t border-stone-200 py-8 dark:border-stone-800">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 dark:text-stone-400">
          <p>
            {siteConfig.assistant.name} responde só com base no currículo, com a fonte de cada
            resposta.
          </p>
          <p className="flex flex-wrap items-center gap-3">
            <span className="font-mono">{data?.assistant.model ?? 'modelo não configurado'}</span>
            <a className="text-accent hover:underline" href={`${API_URL}/api/docs/`} target="_blank" rel="noreferrer">
              contrato da API ↗
            </a>
          </p>
        </div>
      </footer>

      {data && !empty && (
        <ChatDock
          chat={chat}
          assistant={data.assistant}
          knowledge={data.knowledge}
          profileName={firstName}
        />
      )}
    </div>
  )
}
