import { type ReactNode, useMemo } from 'react'
import { AuthContext, type AuthContextValue, type AuthUser } from './authContext'

const mockUser: AuthUser = { uid: 'mock-user-id' }

const mockValue: AuthContextValue = {
    user: mockUser,
    isAuthLoading: false,
    getIdToken: async () => 'mock-id-token',
    signIn: async () => undefined,
    signInWithGoogle: async () => undefined,
    signInWithFacebook: async () => undefined,
    signOut: async () => undefined,
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const value = useMemo(() => mockValue, [])

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
