import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { initializeApp } from 'firebase/app'
import {
    connectAuthEmulator,
    getAuth,
    signInWithEmailAndPassword,
    type User,
} from 'firebase/auth'
import { AuthContext } from './authContext'

const firebaseConfig = {
    apiKey: 'demo-api-key',
    authDomain: 'localhost',
    projectId: 'fake-project',
    appId: 'demo-app-id',
}

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
connectAuthEmulator(
    auth,
    import.meta.env.VITE_FIREBASE_AUTH_EMULATOR_URL || 'http://127.0.0.1:9099',
    { disableWarnings: true },
)

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(auth.currentUser)
    const [isAuthLoading, setIsAuthLoading] = useState(!auth.currentUser)

    const getIdToken = useCallback(async (): Promise<string | null> => {
        const currentUser = auth.currentUser
        return currentUser ? currentUser.getIdToken() : null
    }, [])

    const signIn = useCallback(async (email: string, password: string) => {
        const result = await signInWithEmailAndPassword(auth, email, password)
        setUser(result.user)
    }, [])

    const signOut = useCallback(async () => {
        await auth.signOut()
        setUser(null)
    }, [])

    const value = useMemo(() => ({
        user,
        isAuthLoading,
        getIdToken,
        signIn,
        signInWithGoogle: async () => undefined,
        signInWithFacebook: async () => undefined,
        signOut,
    }), [user, getIdToken, signIn, signOut, isAuthLoading])

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged(nextUser => {
            setUser(nextUser)
            setIsAuthLoading(false)
        })
        return unsubscribe
    }, [])

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
