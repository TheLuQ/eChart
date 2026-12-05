import { useEffect, useState, type DependencyList } from 'react'
import type { ApiContext } from '../api/client'
import { useAuth } from '../contexts/authContext'

interface QueryState<T> {
    data: T | undefined
    error: Error | null
    isLoading: boolean
}

/**
 * Runs `fetcher` when `deps` change, aborting the previous request.
 * `fetcher` receives the authenticated API context (token getter and abort signal).
 */
export function useApiQuery<T>(fetcher: (api: ApiContext) => Promise<T>, deps: DependencyList): QueryState<T> {
    const { getIdToken } = useAuth()
    const [state, setState] = useState<QueryState<T>>({ data: undefined, error: null, isLoading: true })

    useEffect(() => {
        const controller = new AbortController()
        setState({ data: undefined, error: null, isLoading: true })

        fetcher({ getIdToken, signal: controller.signal })
            .then(data => {
                if (!controller.signal.aborted) setState({ data, error: null, isLoading: false })
            })
            .catch((error: unknown) => {
                if (controller.signal.aborted) return
                setState({
                    data: undefined,
                    error: error instanceof Error ? error : new Error(String(error)),
                    isLoading: false,
                })
            })

        return () => controller.abort()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [getIdToken, ...deps])

    return state
}
