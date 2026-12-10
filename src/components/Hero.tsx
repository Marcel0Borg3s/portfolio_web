import { siteConfig } from '../config/site'
import { parseIdentity } from '../lib/identity'
import type { Portfolio, Profile } from '../types/portfolio'

interface HeroProps {
  profile: Profile | null
  portfolio: Portfolio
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

export function Hero({ profile, portfolio }: HeroProps) {
  const identity = profile
    ? parseIdentity(profile.personal_data)
    : { name: 'Portfólio', role: '', contacts: '' }
  const cv = portfolio.candidate.cv
  const summary = profile?.personal_show?.trim() ?? ''
  const extension = cv.filename?.split('.').pop()?.toUpperCase() ?? 'arquivo'

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-0 h-80 w-[36rem] rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative space-y-6 pb-8">
        <p className="eyebrow">Currículo com IA · open source</p>

        <div>
          <h1 className="text-4xl leading-[1.05] sm:text-5xl">{identity.name}</h1>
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
    </section>
  )
}
