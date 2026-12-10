import { useEffect, useRef, useState } from 'react'

import { siteConfig } from '../config/site'
import type { ChatApi, ChatMessage } from '../hooks/useChat'
import type { AssistantState, KnowledgeState } from '../types/portfolio'
import { Assistant } from './Assistant'

interface ChatPanelProps {
  chat: ChatApi
  assistant: AssistantState
  knowledge?: KnowledgeState
  profileName: string
  variant?: 'hero' | 'sheet' | 'sticky'
  onClose?: () => void
}

function SourceChips({ sources }: { sources: ChatMessage['sources'] }) {
  if (sources.length === 0) return null
  const visible = sources.slice(0, 3)
  const hidden = sources.length - visible.length

  return (
    <div className="mt-2 flex flex-wrap items-center gap-1.5">
      <span className="text-[11px] uppercase tracking-wide text-stone-400">
        {siteConfig.ui.sources}
      </span>
      {visible.map((source) => (
        <span key={`${source.ref}-${source.title}-${source.page ?? 'x'}`} className="chip" title={source.snippet}>
          {source.title}
          {source.page ? `, p.${source.page}` : ''}
        </span>
      ))}
      {hidden > 0 && <span className="chip">+{hidden}</span>}
    </div>
  )
}

function Bubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user'

  if (isUser) {
    return (
      <div className="flex justify-end">
        <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-accent px-3.5 py-2 text-sm text-white shadow-sm shadow-accent/20">
          {message.text}
        </p>
      </div>
    )
  }

  const tone = message.failed
    ? 'border-red-400/40 bg-red-500/5 text-red-600 dark:text-red-300'
    : message.refused
      ? 'border-amber-400/40 bg-amber-400/5 text-amber-700 dark:text-amber-200'
      : 'border-stone-200 bg-white text-stone-700 dark:border-stone-700/70 dark:bg-stone-800/60 dark:text-stone-200'

  return (
    <div className="flex gap-2.5">
      <Assistant size="sm" status={message.pending ? 'thinking' : 'idle'} />
      <div className="min-w-0">
        <div className={`rounded-2xl rounded-tl-sm border px-3.5 py-2 text-sm leading-relaxed ${tone}`}>
          {message.pending ? (
            <span className="flex items-center gap-1.5 py-1" aria-label={siteConfig.ui.thinking}>
              <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.2s]" />
              <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.1s]" />
              <span className="size-1.5 animate-bounce rounded-full bg-current" />
              <span className="ml-1 text-xs opacity-70">{siteConfig.ui.thinking}</span>
            </span>
          ) : (
            <p className="whitespace-pre-line">
              {message.text}
              {message.typing && <span className="ml-0.5 inline-block h-4 w-px animate-pulse bg-current align-text-bottom" />}
            </p>
          )}
        </div>
        <SourceChips sources={message.sources} />
      </div>
    </div>
  )
}

export function ChatPanel({
  chat,
  assistant,
  knowledge,
  profileName,
  variant = 'hero',
  onClose,
}: ChatPanelProps) {
  const [question, setQuestion] = useState('')
  const endRef = useRef<HTMLDivElement>(null)
  const disabled = !assistant.ready
  const empty = chat.messages.length === 0

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [chat.messages])

  function submit(text: string) {
    if (disabled) return
    setQuestion('')
    void chat.send(text)
  }

  return (
    <section
      className={`card relative flex flex-col overflow-hidden ${
        variant === 'hero'
          ? 'h-[30rem] sm:h-[32rem]'
          : variant === 'sticky'
            ? 'h-[calc(100dvh-7.5rem)] max-h-[42rem] shadow-xl shadow-stone-900/5 ring-1 ring-accent/10 dark:shadow-black/40'
            : 'h-full'
      }`}
      aria-label={`${siteConfig.assistant.name}, ${siteConfig.assistant.role}`}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-accent/10 to-transparent" />

      <header className="relative flex items-center gap-3 border-b border-stone-200 p-4 dark:border-stone-800">
        <Assistant status={chat.status} size="md" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-stone-900 dark:text-stone-50">
            {siteConfig.assistant.name}
            <span className="ml-2 text-xs font-normal text-stone-400">
              {siteConfig.assistant.role}
            </span>
          </p>
          <p className="flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400">
            <span
              className={`size-1.5 rounded-full ${assistant.ready ? 'bg-emerald-500' : 'bg-amber-500'}`}
            />
            {disabled
              ? 'assistente indisponível agora'
              : chat.status === 'thinking'
                ? 'consultando o currículo'
                : chat.status === 'typing'
                  ? 'digitando'
                  : `conhece o currículo de ${profileName}`}
          </p>
        </div>
        {!empty && (
          <button type="button" onClick={() => void chat.reset()} className="btn-ghost !px-2.5 !py-1 text-xs">
            {siteConfig.ui.newChat}
          </button>
        )}
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar o chat"
            className="grid size-8 shrink-0 place-items-center rounded-lg text-stone-500 transition hover:bg-stone-100 hover:text-stone-800 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-100"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        )}
      </header>

      <div className="relative flex flex-1 flex-col gap-4 overflow-y-auto p-4">
        {empty && (
          <>
            <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-300">
              {siteConfig.assistant.greeting}
            </p>
            <div className="grid gap-2">
              {siteConfig.assistant.suggestions.map((suggestion, index) => (
                <button
                  key={suggestion}
                  type="button"
                  disabled={disabled}
                  onClick={() => submit(suggestion)}
                  className="group flex items-center justify-between gap-2 rounded-xl border border-stone-200 px-3 py-2 text-left text-sm text-stone-700 transition hover:border-accent/60 hover:bg-accent/5 disabled:opacity-50 dark:border-stone-700 dark:text-stone-200 dark:hover:border-accent/60"
                >
                  <span>{suggestion}</span>
                  <span className="text-xs text-stone-500 transition group-hover:text-accent dark:text-stone-400">
                    {String(index + 1).padStart(2, '0')} →
                  </span>
                </button>
              ))}
            </div>

            {knowledge && knowledge.sections.length > 0 && (
              <div className="mt-auto pt-2">
                <p className="meta">o que ele leu</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {knowledge.sections.map((section) => (
                    <span key={section.kind} className="chip">
                      {section.title.replace(/\s*\(.*?\)\s*/, '')}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {chat.messages.map((message) => (
          <Bubble key={message.id} message={message} />
        ))}
        <div ref={endRef} />
      </div>

      {knowledge && knowledge.indexed && (
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-stone-200 px-4 py-2 font-mono text-[11px] uppercase tracking-wide text-stone-500 dark:border-stone-800 dark:text-stone-400">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          <span>
            base: {knowledge.sections.length} seções · {knowledge.chunks} trechos
          </span>
          <span className="text-stone-500 dark:text-stone-500">{knowledge.embedding_model}</span>
        </div>
      )}

      <form
        className="border-t border-stone-200 p-3 dark:border-stone-800"
        onSubmit={(event) => {
          event.preventDefault()
          submit(question)
        }}
      >
        <div className="flex items-stretch gap-2">
          <input
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            disabled={disabled}
            maxLength={1000}
            placeholder={disabled ? 'assistente indisponível' : siteConfig.ui.askHere}
            aria-label={siteConfig.ui.askHere}
            className="min-w-0 flex-1 rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900 placeholder:text-stone-500 focus:border-accent focus:outline-none disabled:opacity-60 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:placeholder:text-stone-500"
          />
          <button type="submit" disabled={disabled || !question.trim()} className="btn-primary">
            {siteConfig.ui.ask}
          </button>
        </div>
        <p className="mt-2 text-xs leading-snug text-stone-500 dark:text-stone-400">
          {siteConfig.assistant.disclaimer}
        </p>
      </form>
    </section>
  )
}
