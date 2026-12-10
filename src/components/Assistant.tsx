import type { AssistantStatus } from '../hooks/useChat'

interface AssistantProps {
  status: AssistantStatus
  size?: 'sm' | 'md' | 'lg'
}

const SIZES = {
  sm: { box: 'size-9 rounded-xl', eye: 'size-1', gap: 'gap-1', smile: 'w-3' },
  md: { box: 'size-12 rounded-2xl', eye: 'size-1.5', gap: 'gap-1.5', smile: 'w-4' },
  lg: { box: 'size-20 rounded-[1.6rem]', eye: 'size-2.5', gap: 'gap-2.5', smile: 'w-7' },
} as const

/**
 * O personagem do assistente: dois olhos e um sorriso, desenhado em CSS e SVG,
 * sem imagem externa, então acompanha a cor de destaque de src/index.css.
 */
export function Assistant({ status, size = 'md' }: AssistantProps) {
  const scale = SIZES[size]
  const busy = status === 'thinking'

  return (
    <div className="relative shrink-0" aria-hidden="true">
      <div
        className={`absolute inset-0 rounded-[inherit] bg-accent blur-md ${busy ? 'animate-pulse opacity-70' : 'opacity-40'} ${scale.box}`}
      />
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-accent-strong via-accent to-accent-soft text-white shadow-lg shadow-accent/25 ${scale.box} ${busy ? 'animate-float' : ''}`}
      >
        <div className={`flex ${scale.gap} ${busy ? 'animate-blink' : ''}`}>
          <span className={`rounded-full bg-white/95 ${scale.eye}`} />
          <span className={`rounded-full bg-white/95 ${scale.eye}`} />
        </div>
        <svg
          viewBox="0 0 24 10"
          className={`mt-[14%] ${scale.smile}`}
          fill="none"
          stroke="rgba(255,255,255,0.92)"
          strokeWidth="2.4"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M2.6 2.6c2.4 4 16.4 4 18.8 0" />
        </svg>
      </div>
      {busy && (
        <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-emerald-400 text-[8px] font-bold text-emerald-950">
          ...
        </span>
      )}
    </div>
  )
}
