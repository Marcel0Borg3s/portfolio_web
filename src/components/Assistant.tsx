import type { AssistantStatus } from '../hooks/useChat'

interface AssistantProps {
  status: AssistantStatus
  size?: 'sm' | 'md' | 'lg'
}

const SIZES = {
  sm: { box: 'size-9 rounded-xl', eye: 'size-1', gap: 'gap-1' },
  md: { box: 'size-12 rounded-2xl', eye: 'size-1.5', gap: 'gap-1.5' },
  lg: { box: 'size-20 rounded-[1.6rem]', eye: 'size-2.5', gap: 'gap-2.5' },
} as const

/**
 * O personagem do assistente. Sem imagem externa: é desenhado com CSS,
 * então acompanha a cor de destaque definida em src/index.css.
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
        className={`relative grid place-items-center bg-gradient-to-br from-accent-strong via-accent to-accent-soft text-white shadow-lg shadow-accent/25 ${scale.box} ${busy ? 'animate-float' : ''}`}
      >
        <div className={`flex ${scale.gap} ${busy ? 'animate-blink' : ''}`}>
          <span className={`rounded-full bg-white/95 ${scale.eye}`} />
          <span className={`rounded-full bg-white/95 ${scale.eye}`} />
        </div>
        <span className="absolute bottom-[22%] h-px w-[28%] rounded-full bg-white/70" />
      </div>
      {busy && (
        <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-emerald-400 text-[8px] font-bold text-emerald-950">
          ...
        </span>
      )}
    </div>
  )
}
