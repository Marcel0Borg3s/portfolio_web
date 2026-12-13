import { useState } from 'react'
import type { ReactNode } from 'react'

import { siteConfig } from '../config/site'
import type {
  Certification,
  Education,
  Experience,
  Portfolio,
  Project,
  Skill,
} from '../types/portfolio'

/** Ano corrente fixado no carregamento, fora do render, para não recriar a data a cada frame. */
const CURRENT_YEAR = new Date().getFullYear()

function Section({
  index,
  id,
  title,
  count,
  children,
}: {
  index: string
  id: string
  title: string
  count?: number
  children: ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-stone-200 py-10 dark:border-stone-800">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow">{index}</p>
          <h2 className="mt-1 text-2xl sm:text-3xl">{title}</h2>
        </div>
        {typeof count === 'number' && count > 0 && (
          <span className="meta">
            {count} {count === 1 ? 'item' : 'itens'}
          </span>
        )}
      </div>
      {children}
    </section>
  )
}

function splitHeadline(text: string): [string, string] {
  const cut = text.indexOf('. ')
  if (cut === -1 || cut > 150) return ['', text]
  return [text.slice(0, cut), text.slice(cut + 2)]
}

/**
 * Ordem de interesse: prioridade maior primeiro (configurada no admin).
 * A API já entrega ordenado; repetir aqui protege o layout de qualquer mudança.
 */
function byInterest<T extends { priority: number; created_at: string }>(items: T[]): T[] {
  return [...items].sort(
    (left, right) =>
      right.priority - left.priority || left.created_at.localeCompare(right.created_at),
  )
}

function ExperienceCard({ item }: { item: Experience }) {
  const [headline, body] = splitHeadline(item.profissional_exp)

  return (
    <article className="card p-5">
      {headline && (
        <h3 className="text-base font-semibold text-stone-900 dark:text-stone-100">{headline}</h3>
      )}
      <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-stone-600 dark:text-stone-400">
        {body}
      </p>
    </article>
  )
}

function EducationCard({ item }: { item: Education }) {
  const ongoing = item.end_year !== null && item.end_year > CURRENT_YEAR
  const period =
    item.start_year && item.end_year
      ? `${item.start_year} a ${item.end_year}${ongoing ? ' · cursando' : ''}`
      : item.end_year
        ? `concluída em ${item.end_year}`
        : item.start_year
          ? `desde ${item.start_year}`
          : ''

  return (
    <article className="card p-5">
      {period && <p className="meta">{period}</p>}
      <h3 className="mt-1 text-base font-semibold text-stone-900 dark:text-stone-100">
        {item.course}
      </h3>
      <p className="text-sm text-stone-600 dark:text-stone-400">
        {item.institution}
        {item.level ? ` · ${item.level}` : ''}
      </p>
      {item.description && (
        <p className="mt-2 text-sm leading-relaxed text-stone-500 dark:text-stone-400">
          {item.description}
        </p>
      )}
    </article>
  )
}

/** Rótulo exibido para a categoria: o mapa de site.ts evita "Operacao" na tela. */
function categoryLabel(category: string) {
  const key = category.trim().toLowerCase()
  const mapped = siteConfig.categoryLabels[key]
  if (mapped) return mapped
  const words = key.replace(/[-_]/g, ' ')
  return words.charAt(0).toUpperCase() + words.slice(1)
}

function skillGroups(items: Skill[]) {
  const groups = new Map<string, Skill[]>()
  for (const item of items) {
    const key = item.category?.trim() || 'geral'
    groups.set(key, [...(groups.get(key) ?? []), item])
  }
  return groups
}

function SkillGroups({ items }: { items: Skill[] }) {
  const groups = skillGroups(items)

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {[...groups.entries()].map(([category, group]) => (
        <article key={category} className="card p-5">
          <p className="meta">{categoryLabel(category)}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {group.map((skill) => (
              <span key={skill.id} className="chip" title={skill.description || skill.name}>
                {skill.name}
                {skill.level ? ` · ${skill.level}` : ''}
              </span>
            ))}
          </div>
          {group.some((skill) => skill.description) && (
            <p className="mt-3 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
              {group
                .map((skill) => skill.description)
                .filter(Boolean)
                .join(' ')}
            </p>
          )}
        </article>
      ))}
    </div>
  )
}

function ProjectCard({ item, wide = false }: { item: Project; wide?: boolean }) {
  const techs = item.technologies
    .split(',')
    .map((tech) => tech.trim())
    .filter(Boolean)

  return (
    <article className={`card flex flex-col p-5${wide ? ' sm:col-span-2' : ''}`}>
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold text-stone-900 dark:text-stone-100">{item.title}</h3>
        {item.is_featured && (
          <span className="chip !border-accent/40 !bg-accent/10 !text-accent">destaque</span>
        )}
      </div>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
        {item.description}
      </p>
      {item.image_url && (
        <a
          className="mt-3 block overflow-hidden rounded-xl border border-stone-200 bg-stone-100 dark:border-stone-800 dark:bg-stone-800"
          href={item.image_url}
          target="_blank"
          rel="noreferrer"
        >
          <img
            className="h-auto w-full"
            src={item.image_url}
            alt={item.image_alt || item.title}
            decoding="async"
          />
        </a>
      )}
      {techs.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {techs.map((tech) => (
            <span key={`${item.id}-${tech}`} className="chip">
              {tech}
            </span>
          ))}
        </div>
      )}
      {(item.repository_url || item.deploy_url || item.secondary_url) && (
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          {item.repository_url && (
            <a className="text-accent hover:underline" href={item.repository_url} target="_blank" rel="noreferrer">
              Repositório ↗
            </a>
          )}
          {item.deploy_url && (
            <a className="text-accent hover:underline" href={item.deploy_url} target="_blank" rel="noreferrer">
              Demo ↗
            </a>
          )}
          {item.secondary_url && (
            <a className="text-accent hover:underline" href={item.secondary_url} target="_blank" rel="noreferrer">
              {item.secondary_label || 'Link'} ↗
            </a>
          )}
        </div>
      )}
    </article>
  )
}

function CertificationRow({ item }: { item: Certification }) {
  const year = item.issue_date ? new Date(item.issue_date).getFullYear() : null

  return (
    <li className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 py-3 last:border-0 dark:border-stone-800">
      <div>
        <p className="text-sm font-medium text-stone-800 dark:text-stone-100">{item.name}</p>
        <p className="text-xs text-stone-500 dark:text-stone-400">
          {item.issuer}
          {item.description ? ` · ${item.description}` : ''}
        </p>
      </div>
      <div className="flex items-center gap-3">
        {year && <span className="meta">{year}</span>}
        {item.credential_url && (
          <a className="text-xs text-accent hover:underline" href={item.credential_url} target="_blank" rel="noreferrer">
            credencial ↗
          </a>
        )}
      </div>
    </li>
  )
}

function CertificationsList({ items }: { items: Certification[] }) {
  const [showAll, setShowAll] = useState(false)
  const limit = 8
  const ordered = [...items].sort(
    (left, right) =>
      right.priority - left.priority ||
      (right.issue_date ?? '').localeCompare(left.issue_date ?? ''),
  )
  const visible = showAll ? ordered : ordered.slice(0, limit)

  return (
    <div className="card px-5 py-2">
      <ul>
        {visible.map((item) => (
          <CertificationRow key={item.id} item={item} />
        ))}
      </ul>
      {ordered.length > limit && (
        <button
          type="button"
          onClick={() => setShowAll((current) => !current)}
          className="py-3 text-xs font-medium text-accent hover:underline"
        >
          {showAll ? 'mostrar menos' : `ver as outras ${ordered.length - limit}`}
        </button>
      )}
    </div>
  )
}

export function PortfolioSections({ portfolio }: { portfolio: Portfolio }) {
  const { skills } = portfolio.sections
  const experience = byInterest(portfolio.sections.experience)
  const education = byInterest(portfolio.sections.education)
  const projects = byInterest(portfolio.sections.projects)
  const certifications = portfolio.sections.certifications
  const labels = siteConfig.sections

  return (
    <>
      {experience.length > 0 && (
        <Section index="02" id="experiencia" title={labels.experience} count={experience.length}>
          <div className="grid gap-3">
            {experience.map((item) => (
              <ExperienceCard key={item.id} item={item} />
            ))}
          </div>
        </Section>
      )}

      {education.length > 0 && (
        <Section index="03" id="formacao" title={labels.education} count={education.length}>
          <div className="grid gap-3 sm:grid-cols-2">
            {education.map((item) => (
              <EducationCard key={item.id} item={item} />
            ))}
          </div>
        </Section>
      )}

      {skills.length > 0 && (
        <Section index="04" id="competencias" title={labels.skills} count={skillGroups(skills).size}>
          <SkillGroups items={skills} />
        </Section>
      )}

      {projects.length > 0 && (
        <Section index="05" id="projetos" title={labels.projects} count={projects.length}>
          <div className="grid gap-3 sm:grid-cols-2">
            {projects.map((item) => (
              <ProjectCard
                key={item.id}
                item={item}
                wide={item.is_featured && Boolean(item.image_url)}
              />
            ))}
          </div>
        </Section>
      )}

      {certifications.length > 0 && (
        <Section index="06" id="certificacoes" title={labels.certifications} count={certifications.length}>
          <CertificationsList items={certifications} />
        </Section>
      )}
    </>
  )
}
