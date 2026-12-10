import { siteConfig } from '../config/site'
import type { ChatApi } from '../hooks/useChat'
import { parseIdentity } from '../lib/identity'
import type { AssistantState, Portfolio, Profile } from '../types/portfolio'
import { ChatPanel } from './ChatPanel'

interface HeroProps {
  profile: Profile | null
  portfolio: Portfolio
  assistant: AssistantState
  chat: ChatApi
}

function stats(portfolio: Portfolio) {
  const { experience, education, skills, projects } = portfolio.sections
  return [
    { label: 'experiências', value: experience.length },
    { label: 'formações', value: education.length },
    { label: 'categorias', value: skills.length },
    { label: 'projetos', value: projects.length },
  ]
}

export function Hero({ profile, portfolio, assistant, chat }: HeroProps) {
  const identity = profile
    ? parseIdentity(profile.personal_data)
    : { name: 'Portfólio', role: '', contacts: '' }
  const firstName = identity.name.split(' ')[0]
  const cv = portfolio.candidate.cv
  const summary = profile?.personal_show?.trim() ?? ''
  const extension = cv.filename?.split('.').pop()?.toUpperCase() ?? 'arquivo'

  return (
    <section className="relative overflow-hidden border-b border-stone-200 dark:border-stone-800">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_1.02fr] lg:items-start lg:py-14">
        <div className="space-y-6">
          <p className="eyebrow">Currículo com IA · open source</p>

          <div>
            <h1 className="text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">{identity.name}</h1>
            {identity.role && (
              <p className="mt-3 max-w-xl text-base text-stone-600 sm:text-lg dark:text-stone-300">
                {identity.role}
              </p>
            )}
            {identity.contacts && (
              <p className="mt-2 font-mono text-xs text-stone-500 dark:text-stone-400">
                {identity.contacts}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
            {cv.available && cv.view_url && (
              <a className="btn-primary" href={cv.view_url} target="_blank" rel="noreferrer">
                {siteConfig.ui.viewCv}
                <span aria-hidden="true">↗</span>
              </a>
            )}
            {cv.available && cv.download_url && (
              <a className="btn-ghost" href={cv.download_url}>
                {siteConfig.ui.downloadCv}
                <span className="meta !text-inherit">{extension}</span>
              </a>
            )}
          </div>

          {summary && (
            <p className="max-w-xl whitespace-pre-line text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              {summary}
            </p>
          )}

          <dl className="grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-4">
            {stats(portfolio).map((item) => (
              <div key={item.label} className="rounded-xl border border-stone-200 p-3 dark:border-stone-800">
                <dt className="meta">{item.label}</dt>
                <dd className="font-display text-2xl text-stone-900 dark:text-stone-50">
                  {String(item.value).padStart(2, '0')}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:mt-8">
          <ChatPanel
            chat={chat}
            assistant={assistant}
            knowledge={portfolio.knowledge}
            profileName={firstName}
          />
        </div>
      </div>
    </section>
  )
}
