import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { initializeApp } from 'firebase/app'
import {
    getAuth,
    FacebookAuthProvider,
    GoogleAuthProvider,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signInWithPopup,
    signOut as firebaseSignOut,
    type User,
} from 'firebase/auth'
import { AuthContext } from './authContext'

function getRequiredFirebaseEnv(name: string, value: string | undefined): string {
    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`)
    }

    return value
}

const firebaseConfig = {
    apiKey: getRequiredFirebaseEnv('VITE_FIREBASE_API_KEY', import.meta.env.VITE_FIREBASE_API_KEY),
    authDomain: getRequiredFirebaseEnv('VITE_FIREBASE_AUTH_DOMAIN', import.meta.env.VITE_FIREBASE_AUTH_DOMAIN),
    projectId: getRequiredFirebaseEnv('VITE_FIREBASE_PROJECT_ID', import.meta.env.VITE_FIREBASE_PROJECT_ID),
    appId: getRequiredFirebaseEnv('VITE_FIREBASE_APP_ID', import.meta.env.VITE_FIREBASE_APP_ID),
}

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [isAuthLoading, setIsAuthLoading] = useState(true)

    const getIdToken = useCallback(async (): Promise<string | null> => {
        const currentUser = auth.currentUser
        return currentUser ? currentUser.getIdToken() : null
    }, [])

    const signIn = useCallback(async (email: string, password: string) => {
        const result = await signInWithEmailAndPassword(auth, email, password)
        setUser(result.user)
    }, [])

    const signInWithGoogle = useCallback(async () => {
        const result = await signInWithPopup(auth, new GoogleAuthProvider())
        setUser(result.user)
    }, [])

    const signInWithFacebook = useCallback(async () => {
        const result = await signInWithPopup(auth, new FacebookAuthProvider())
        setUser(result.user)
    }, [])

    const signOut = useCallback(async () => {
        await firebaseSignOut(auth)
        setUser(null)
    }, [])

    useEffect(() => {
        return onAuthStateChanged(auth, nextUser => {
            setUser(nextUser)
            setIsAuthLoading(false)
        })
    }, [])

    const value = useMemo(
        () => ({ user, isAuthLoading, getIdToken, signIn, signInWithGoogle, signInWithFacebook, signOut }),
        [user, isAuthLoading, getIdToken, signIn, signInWithGoogle, signInWithFacebook, signOut],
    )

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
