import { useState } from 'react'

import { siteConfig } from '../config/site'
import type { ChatApi } from '../hooks/useChat'
import type { AssistantState, KnowledgeState } from '../types/portfolio'
import { Assistant } from './Assistant'
import { ChatPanel } from './ChatPanel'

interface ChatDockProps {
  chat: ChatApi
  assistant: AssistantState
  knowledge: KnowledgeState
  profileName: string
}

/**
 * Atalho do assistente no celular: barra fixa convidando a perguntar, com opção
 * de dispensar (vira um botão redondo com o personagem).
 */
export function ChatDock({ chat, assistant, knowledge, profileName }: ChatDockProps) {
  const [open, setOpen] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  if (open) {
    return (
      <div
        className="fixed inset-0 z-50 flex flex-col justify-end bg-black/70 backdrop-blur-sm lg:hidden"
        role="dialog"
        aria-modal="true"
        aria-label={`Conversa com ${siteConfig.assistant.name}`}
      >
        <button
          type="button"
          aria-label="Fechar o chat"
          className="absolute inset-0 cursor-default"
          onClick={() => setOpen(false)}
        />
        <div className="relative h-[85dvh] p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]">
          <ChatPanel
            chat={chat}
            assistant={assistant}
            knowledge={knowledge}
            profileName={profileName}
            variant="sheet"
            onClose={() => setOpen(false)}
          />
        </div>
      </div>
    )
  }

  if (dismissed) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Abrir conversa com ${siteConfig.assistant.name}`}
        className="fixed right-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 rounded-2xl shadow-xl shadow-accent/20 lg:hidden"
      >
        <Assistant status={chat.status} size="lg" />
      </button>
    )
  }

  return (
    <div className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 lg:hidden">
      <div className="relative rounded-2xl border border-accent/30 bg-white/95 shadow-xl shadow-accent/10 backdrop-blur dark:bg-stone-900/95">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex w-full items-center gap-3 p-3 pr-10 text-left"
        >
          <Assistant status={chat.status} size="sm" />
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold text-stone-900 dark:text-stone-50">
              Pergunte ao {siteConfig.assistant.name}
            </span>
            <span className="block truncate text-xs text-stone-500 dark:text-stone-400">
              {chat.messages.length > 0
                ? 'continuar a conversa'
                : siteConfig.assistant.suggestions[0]}
            </span>
          </span>
        </button>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dispensar atalho do chat"
          className="absolute right-1.5 top-1.5 grid size-7 place-items-center rounded-lg text-stone-400 transition hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-stone-800 dark:hover:text-stone-200"
        >
          <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>
  )
}
