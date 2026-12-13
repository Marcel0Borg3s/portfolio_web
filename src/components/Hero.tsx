import { siteConfig } from '../config/site'
import { parseContacts, parseIdentity } from '../lib/identity'
import type { Portfolio, Profile } from '../types/portfolio'

interface HeroProps {
  profile: Profile | null
  portfolio: Portfolio
}

/** Cada categoria de competência vira um card, então o número é o de categorias. */
function categoryCount(portfolio: Portfolio) {
  const keys = portfolio.sections.skills.map((skill) => skill.category?.trim() || 'geral')
  return new Set(keys).size
}

function stats(portfolio: Portfolio) {
  const { experience, education, projects } = portfolio.sections
  return [
    { label: 'experiências', value: experience.length },
    { label: 'formações', value: education.length },
    { label: 'categorias', value: categoryCount(portfolio) },
    { label: 'projetos', value: projects.length },
  ]
}

function whatsappHref(number: string, message: string) {
  return `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
}

const iconClass = 'size-3.5 shrink-0'

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className={iconClass} fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05a4.2 4.2 0 0 1 3.75-2.05c3 0 3.4 1.9 3.4 4.4V21h-4v-6.1c0-1.45-.03-3.3-2-3.3-2 0-2.3 1.55-2.3 3.2V21H10V9Z" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className={iconClass} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.9.53 3.68 1.46 5.2L2 22l5.1-1.6a9.9 9.9 0 0 0 4.94 1.3c5.44 0 9.84-4.4 9.84-9.84S17.48 2 12.04 2Zm0 17.9c-1.62 0-3.13-.47-4.4-1.28l-.32-.2-3.03.95.94-2.94-.2-.32a7.94 7.94 0 0 1-1.24-4.27c0-4.42 3.6-8.02 8.02-8.02s8.02 3.6 8.02 8.02-3.6 8.06-7.79 8.06Zm4.5-5.9c-.24-.12-1.45-.72-1.68-.8-.22-.09-.38-.13-.55.12-.16.24-.63.8-.77.96-.14.16-.28.18-.52.06-.24-.12-1.03-.38-1.96-1.21-.72-.65-1.21-1.45-1.35-1.69-.14-.24-.02-.38.1-.5.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.75-1.81-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.7 2.7 4.12 3.68 2.42.98 2.42.65 2.86.61.44-.04 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  )
}

export function Hero({ profile, portfolio }: HeroProps) {
  const identity = profile
    ? parseIdentity(profile.personal_data)
    : { name: 'Portfólio', role: '', contacts: '' }
  const contacts = parseContacts(identity.contacts)
  const whatsapp = siteConfig.contact.whatsapp
  const cv = portfolio.candidate.cv
  const summary = profile?.personal_show?.trim() ?? ''
  const [lead, ...rest] = summary
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)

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
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {contacts.email && (
              <a className="btn-ghost !py-1.5 text-xs" href={`mailto:${contacts.email}`}>
                <MailIcon />
                {contacts.email}
              </a>
            )}
            {contacts.linkedin && (
              <a
                className="btn-ghost !py-1.5 text-xs"
                href={contacts.linkedin.href}
                target="_blank"
                rel="noreferrer"
              >
                <LinkedInIcon />
                {contacts.linkedin.label}
              </a>
            )}
            {whatsapp.number && (
              <a
                className="btn-whatsapp !py-1.5 text-xs"
                href={whatsappHref(whatsapp.number, whatsapp.message)}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon />
                {siteConfig.ui.whatsapp}
              </a>
            )}
            {contacts.location && <span className="meta ml-1">{contacts.location}</span>}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
          {cv.available && cv.view_url && (
            <a className="btn-primary" href={cv.view_url} target="_blank" rel="noreferrer">
              {siteConfig.ui.viewCv}
              <span aria-hidden="true">↗</span>
            </a>
          )}
          {cv.pdf_download_url && (
            <a className="btn-ghost" href={cv.pdf_download_url}>
              {siteConfig.ui.downloadCv}
              <span className="meta !text-inherit">PDF</span>
            </a>
          )}
          {cv.download_url && (
            <a className="btn-ghost" href={cv.download_url} title={siteConfig.ui.downloadDocxTitle}>
              {siteConfig.ui.downloadDocx}
              <span aria-hidden="true">↓</span>
            </a>
          )}
        </div>

        {lead && (
          <div className="max-w-xl space-y-3">
            <p className="border-l-2 border-accent pl-3 text-sm font-medium leading-relaxed text-stone-800 dark:text-stone-200">
              {lead}
            </p>
            {rest.map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="text-sm leading-relaxed text-stone-600 dark:text-stone-400"
              >
                {paragraph}
              </p>
            ))}
          </div>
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
