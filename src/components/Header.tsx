import { siteConfig } from '../config/site'
import type { CVLinks } from '../types/portfolio'
import { ThemeToggle } from './ThemeToggle'

interface HeaderProps {
  cv: CVLinks | null
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  brand: string
}

const NAV = [
  { href: '#experiencia', label: 'Experiência' },
  { href: '#formacao', label: 'Formação' },
  { href: '#competencias', label: 'Competências' },
  { href: '#projetos', label: 'Projetos' },
]

export function Header({ cv, theme, onToggleTheme, brand }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200 bg-stone-50/85 backdrop-blur dark:border-stone-800 dark:bg-[#14130f]/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
        <a href="#topo" className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-lg bg-accent text-white shadow-sm shadow-accent/30">
            <span className="flex gap-1">
              <span className="size-1 rounded-full bg-white/95" />
              <span className="size-1 rounded-full bg-white/95" />
            </span>
          </span>
          <span className="hidden text-sm font-semibold text-stone-800 sm:block dark:text-stone-100">
            {brand}
          </span>
        </a>

        <nav className="ml-auto hidden items-center gap-5 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium uppercase tracking-wide text-stone-500 transition hover:text-accent dark:text-stone-400"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          {cv?.available && cv.view_url && (
            <a
              className="btn-ghost hidden !px-3 !py-1.5 text-xs sm:inline-flex"
              href={cv.view_url}
              target="_blank"
              rel="noreferrer"
            >
              {siteConfig.ui.viewCv}
            </a>
          )}
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  )
}
