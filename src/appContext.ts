import { createContext, useContext, type Dispatch, type SetStateAction } from 'react'

export interface Band {
    id: string
    name: string
}

interface AppContextValue {
    bands: Band[]
    setBands: Dispatch<SetStateAction<Band[]>>
    possibleBandIds: string[]
    setPossibleBandIds: Dispatch<SetStateAction<string[]>>
    bandsLoaded: boolean
    setBandsLoaded: Dispatch<SetStateAction<boolean>>
    chosenBandId: string | null
    setChosenBandId: Dispatch<SetStateAction<string | null>>
}

export const AppContext = createContext<AppContextValue | undefined>(undefined)

export function useAppContext() {
    const context = useContext(AppContext)
    if (context === undefined) {
        throw new Error('useAppContext must be used within an AppContextProvider')
    }
    return context
}
