import { useState, type ReactNode } from 'react'
import { AppContext, type Band } from './appContext'

export function AppContextProvider({ children }: { children: ReactNode }) {
    const [bands, setBands] = useState<Band[]>([])
    const [possibleBandIds, setPossibleBandIds] = useState<string[]>([])
    const [bandsLoaded, setBandsLoaded] = useState(false)
    const [chosenBandId, setChosenBandId] = useState<string | null>(null)

    return (
        <AppContext.Provider value={{
            bands,
            setBands,
            possibleBandIds,
            setPossibleBandIds,
            bandsLoaded,
            setBandsLoaded,
            chosenBandId,
            setChosenBandId,
        }}>
            {children}
        </AppContext.Provider>
    )
}
