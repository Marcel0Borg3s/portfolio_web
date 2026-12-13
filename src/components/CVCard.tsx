import { siteConfig } from '../config/site'
import type { CVLinks } from '../types/portfolio'

interface CVCardProps {
  cv: CVLinks
  updatedAt: string | null
}

function formatDate(value: string | null): string | null {
  if (!value) return null
  return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' }).format(
    new Date(value),
  )
}

export function CVCard({ cv, updatedAt }: CVCardProps) {
  if (!cv.available) return null
  const updated = formatDate(updatedAt)
  const hasPdf = cv.formats.includes('pdf')
  const extension = cv.filename?.split('.').pop()?.toUpperCase() ?? 'arquivo'
  const hint = hasPdf
    ? siteConfig.ui.cvHintPdf
    : siteConfig.ui.cvHintDocx.replace('{format}', extension)
  const fileLine = hasPdf
    ? [cv.pdf_view_url && 'PDF', cv.download_url && extension].filter(Boolean).join(' e ')
    : cv.filename

  return (
    <section id="curriculo" className="scroll-mt-24 border-t border-stone-200 py-10 dark:border-stone-800">
      <div className="card flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M14 3v5h5" />
              <path d="M19 8v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5Z" />
              <path d="M9 13h6M9 17h4" />
            </svg>
          </div>
          <div>
            <p className="eyebrow">07 · arquivo</p>
            <h2 className="mt-1 text-2xl">{siteConfig.ui.cvTitle}</h2>
            <p className="mt-1 font-mono text-xs text-stone-500 dark:text-stone-400">
              {fileLine}
              {updated ? ` · atualizado em ${updated}` : ''}
            </p>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              {hint}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 sm:flex-col">
          {cv.view_url && (
            <a className="btn-primary" href={cv.view_url} target="_blank" rel="noreferrer">
              {siteConfig.ui.viewCv} <span aria-hidden="true">↗</span>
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
      </div>
    </section>
  )
}
