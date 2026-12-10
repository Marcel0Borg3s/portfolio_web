import { useCallback, useEffect, useState } from 'react'

import { ApiError, api } from '../api/client'
import type { Portfolio } from '../types/portfolio'

export function usePortfolio() {
  const [data, setData] = useState<Portfolio | null>(null)
  const [error, setError] = useState<ApiError | null>(null)
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      setData(await api.portfolio())
    } catch (failure) {
      setError(
        failure instanceof ApiError
          ? failure
          : new ApiError('Erro inesperado ao carregar o portfólio.', 0),
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    // Carga única no primeiro render: o setState imediato é o estado "carregando".
    // oxlint-disable-next-line react/set-state-in-effect
    void load()
  }, [load])

  return { data, error, loading, reload: load }
}
