import { createContext, useContext } from 'react'

export interface AuthUser {
    uid: string
}

export interface AuthContextValue {
    user: AuthUser | null
    isAuthLoading: boolean
    getIdToken: () => Promise<string | null>
    signIn: (email: string, password: string) => Promise<void>
    signInWithGoogle: () => Promise<void>
    signInWithFacebook: () => Promise<void>
    signOut: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function useAuth(): AuthContextValue {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}
