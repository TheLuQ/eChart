import { act, render, screen, waitFor } from '@testing-library/react'
import { AuthContext } from '../contexts/authContext'
import { useApiQuery } from './useApiQuery'

function deferred<T>() {
    let resolve!: (value: T) => void
    const promise = new Promise<T>((res) => {
        resolve = res
    })
    return { promise, resolve }
}

describe('useApiQuery', () => {
    it('clears stale data when the query parameters change', async () => {
        const authValue = {
            user: { uid: 'user-1' },
            isAuthLoading: false,
            getIdToken: async () => 'token-1',
            signIn: async () => { },
            signInWithGoogle: async () => { },
            signInWithFacebook: async () => { },
            signOut: async () => { },
        }

        const initial = deferred<{ bandId: string }>()
        const pending = deferred<{ bandId: string }>()

        function ControlledQuery({ bandId }: { bandId: string }) {
            const { data, isLoading } = useApiQuery(async () => {
                if (bandId === 'A') return await initial.promise
                if (bandId === 'B') return await pending.promise
                return { bandId }
            }, [bandId])

            return <output>{JSON.stringify({ data: data?.bandId ?? null, isLoading })}</output>
        }

        const { rerender } = render(
            <AuthContext.Provider value={authValue}>
                <ControlledQuery bandId="A" />
            </AuthContext.Provider>,
        )

        await act(async () => {
            initial.resolve({ bandId: 'A' })
        })
        await waitFor(() => expect(screen.getByText(JSON.stringify({ data: 'A', isLoading: false }))).toBeInTheDocument())

        await act(async () => {
            rerender(
                <AuthContext.Provider value={authValue}>
                    <ControlledQuery bandId="B" />
                </AuthContext.Provider>,
            )
        })

        await waitFor(() => expect(screen.getByText(JSON.stringify({ data: null, isLoading: true }))).toBeInTheDocument())
        await act(async () => {
            pending.resolve({ bandId: 'B' })
        })
    })
})
