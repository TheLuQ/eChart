import { render, screen, waitFor } from '@testing-library/react'
import type { User } from 'firebase/auth'
import type { ReactNode } from 'react'
import { BandsProvider } from './BandsProvider'
import { useBands, type Band } from './bandsContext'
import { AuthContext, type AuthContextValue } from './authContext'

function ProviderState() {
    const { bands, areBandsLoaded } = useBands()
    return <output>{JSON.stringify({ bands, areBandsLoaded })}</output>
}

function response(bands: Band[], ok = true) {
    return {
        ok,
        json: async () => bands,
    } as Response
}

function fakeUser(uid: string) {
    return { uid } as User
}

function renderWithAuth(ui: ReactNode, overrides: Partial<AuthContextValue> = {}) {
    const defaults: AuthContextValue = {
        user: fakeUser('user-1'),
        isAuthLoading: false,
        getIdToken: async () => 'token-1',
        signIn: async () => { },
        signInWithGoogle: async () => { },
        signInWithFacebook: async () => { },
        signOut: async () => { },
    }
    const wrap = (value: AuthContextValue, children: ReactNode) => (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    )
    const result = render(wrap({ ...defaults, ...overrides }, ui))
    return {
        ...result,
        rerenderWithAuth: (next: Partial<AuthContextValue>) =>
            result.rerender(wrap({ ...defaults, ...next }, ui)),
    }
}

describe('BandsProvider band loading', () => {
    beforeEach(() => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue(response([{ id: 'friends', name: 'Friends' }])))
    })

    afterEach(() => {
        vi.unstubAllGlobals()
    })

    it('does not load bands while auth is loading', () => {
        renderWithAuth(
            <BandsProvider><ProviderState /></BandsProvider>,
            { user: null, isAuthLoading: true },
        )

        expect(screen.getByText(JSON.stringify({ bands: [], areBandsLoaded: false }))).toBeInTheDocument()
        expect(fetch).not.toHaveBeenCalled()
    })

    it('returns no bands and skips the request when logged out', async () => {
        renderWithAuth(
            <BandsProvider><ProviderState /></BandsProvider>,
            { user: null },
        )

        await screen.findByText(JSON.stringify({ bands: [], areBandsLoaded: true }))
        expect(fetch).not.toHaveBeenCalled()
    })

    it('loads bands with the bearer token when logged in', async () => {
        renderWithAuth(<BandsProvider><ProviderState /></BandsProvider>)

        await screen.findByText(JSON.stringify({
            bands: [{ id: 'friends', name: 'Friends' }],
            areBandsLoaded: true,
        }))
        expect(fetch).toHaveBeenCalledWith('/api/bands', {
            headers: { Authorization: 'Bearer token-1' },
        })
    })

    it('fetches again with the new token when the user changes', async () => {
        vi.mocked(fetch)
            .mockResolvedValueOnce(response([{ id: 'friends', name: 'Friends' }]))
            .mockResolvedValueOnce(response([{ id: 'new-account-band', name: 'New Account Band' }]))

        const { rerenderWithAuth } = renderWithAuth(
            <BandsProvider><ProviderState /></BandsProvider>,
        )

        await waitFor(() => expect(fetch).toHaveBeenCalledTimes(1))
        rerenderWithAuth({ user: fakeUser('user-2'), getIdToken: async () => 'token-2' })

        await waitFor(() => expect(fetch).toHaveBeenCalledTimes(2))
        expect(fetch).toHaveBeenLastCalledWith('/api/bands', {
            headers: { Authorization: 'Bearer token-2' },
        })
        await screen.findByText(JSON.stringify({
            bands: [{ id: 'new-account-band', name: 'New Account Band' }],
            areBandsLoaded: true,
        }))
    })

    it('clears bands and finishes loading when the request fails', async () => {
        vi.mocked(fetch).mockResolvedValue(response([], false))

        renderWithAuth(<BandsProvider><ProviderState /></BandsProvider>)

        await screen.findByText(JSON.stringify({ bands: [], areBandsLoaded: true }))
    })
})
