import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { BandsContext, type Band } from './bandsContext'
import { useAuth } from './authContext'
import { getBands } from '../api/bands'

export function BandsProvider({ children }: { children: ReactNode }) {
    const { user, isAuthLoading, getIdToken } = useAuth()
    const [bands, setBands] = useState<Band[]>([])
    const [areBandsLoaded, setAreBandsLoaded] = useState(false)
    const [selectedBandId, setSelectedBandId] = useState<string | null>(null)

    useEffect(() => {
        if (isAuthLoading) {
            setAreBandsLoaded(false)
            return
        }

        if (!user) {
            setBands([])
            setSelectedBandId(null)
            setAreBandsLoaded(true)
            return
        }

        let cancelled = false
        setAreBandsLoaded(false)

        getBands({ getIdToken })
            .then((availableBands: Band[]) => {
                if (cancelled) return
                setBands(availableBands)
                setSelectedBandId(currentBandId =>
                    currentBandId && availableBands.some(band => band.id === currentBandId)
                        ? currentBandId
                        : null,
                )
                setAreBandsLoaded(true)
            })
            .catch(() => {
                if (cancelled) return
                setBands([])
                setSelectedBandId(null)
                setAreBandsLoaded(true)
            })

        return () => {
            cancelled = true
        }
    }, [user, isAuthLoading, getIdToken])

    const value = useMemo(
        () => ({ bands, areBandsLoaded, selectedBandId, setSelectedBandId }),
        [bands, areBandsLoaded, selectedBandId],
    )

    return <BandsContext.Provider value={value}>{children}</BandsContext.Provider>
}
