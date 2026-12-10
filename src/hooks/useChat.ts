import { useCallback, useEffect, useRef, useState } from 'react'

import { ApiError, api } from '../api/client'
import type { Source } from '../types/portfolio'

export type ChatRole = 'user' | 'assistant'

export interface ChatMessage {
  id: string
  role: ChatRole
  text: string
  sources: Source[]
  refused?: boolean
  failed?: boolean
  pending?: boolean
  typing?: boolean
}

export type AssistantStatus = 'idle' | 'thinking' | 'typing'

const SESSION_KEY = 'portfolio.session'

function newId(): string {
  return crypto.randomUUID()
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [status, setStatus] = useState<AssistantStatus>('idle')
  const [sessionId, setSessionId] = useState<string | null>(() =>
    window.sessionStorage.getItem(SESSION_KEY),
  )
  const typingTimers = useRef<number[]>([])

  const stopTyping = useCallback(() => {
    typingTimers.current.forEach((timer) => window.clearTimeout(timer))
    typingTimers.current = []
  }, [])

  /** Revela a resposta aos poucos, como se o personagem estivesse digitando. */
  const revealAnswer = useCallback(
    (id: string, fullText: string) => {
      if (prefersReducedMotion()) {
        setMessages((current) =>
          current.map((message) =>
            message.id === id ? { ...message, text: fullText, typing: false } : message,
          ),
        )
        setStatus('idle')
        return
      }

      const step = Math.max(2, Math.round(fullText.length / 90))
      let cursor = 0
      setStatus('typing')

      const tick = () => {
        cursor = Math.min(fullText.length, cursor + step)
        const slice = fullText.slice(0, cursor)
        setMessages((current) =>
          current.map((message) =>
            message.id === id ? { ...message, text: slice, typing: cursor < fullText.length } : message,
          ),
        )
        if (cursor < fullText.length) {
          typingTimers.current.push(window.setTimeout(tick, 16))
        } else {
          setStatus('idle')
        }
      }
      tick()
    },
    [],
  )

  // Retoma a conversa da aba quando a página recarrega
  useEffect(() => {
    if (!sessionId) return
    let cancelled = false
    void (async () => {
      try {
        const history = await api.history(sessionId)
        if (cancelled || history.count === 0) return
        setMessages(
          history.turns.flatMap((turn) => [
            {
              id: `${turn.id}-q`,
              role: 'user' as const,
              text: turn.question,
              sources: [],
            },
            {
              id: `${turn.id}-a`,
              role: 'assistant' as const,
              text: turn.answer,
              sources: turn.sources ?? [],
              refused: false,
            },
          ]),
        )
      } catch {
        window.sessionStorage.removeItem(SESSION_KEY)
        setSessionId(null)
      }
    })()
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => () => stopTyping(), [stopTyping])

  const send = useCallback(
    async (question: string) => {
      const trimmed = question.trim()
      if (!trimmed || status === 'thinking') return

      const answerId = newId()
      setMessages((current) => [
        ...current,
        { id: newId(), role: 'user', text: trimmed, sources: [] },
        { id: answerId, role: 'assistant', text: '', sources: [], pending: true },
      ])
      setStatus('thinking')

      try {
        const response = await api.chat(trimmed, sessionId)
        setSessionId(response.session_id)
        window.sessionStorage.setItem(SESSION_KEY, response.session_id)
        setMessages((current) =>
          current.map((message) =>
            message.id === answerId
              ? {
                  ...message,
                  pending: false,
                  refused: response.refused,
                  sources: response.sources,
                }
              : message,
          ),
        )
        revealAnswer(answerId, response.answer)
      } catch (failure) {
        const message =
          failure instanceof ApiError
            ? failure.message
            : 'Não foi possível obter a resposta agora.'
        setMessages((current) =>
          current.map((item) =>
            item.id === answerId
              ? {
                  ...item,
                  pending: false,
                  failed: true,
                  text: message,
                }
              : item,
          ),
        )
        setStatus('idle')
      }
    },
    [revealAnswer, sessionId, status],
  )

  const reset = useCallback(async () => {
    stopTyping()
    if (sessionId) {
      try {
        await api.clearSession(sessionId)
      } catch {
        // sessão já pode ter expirado: seguir limpando a tela
      }
    }
    window.sessionStorage.removeItem(SESSION_KEY)
    setSessionId(null)
    setMessages([])
    setStatus('idle')
  }, [sessionId, stopTyping])

  return { messages, status, sessionId, send, reset }
}

export type ChatApi = ReturnType<typeof useChat>
