import { createContext, useContext, type Dispatch, type SetStateAction } from 'react'

export interface Band {
    id: string
    name: string
}

export interface BandsContextValue {
    bands: Band[]
    areBandsLoaded: boolean
    selectedBandId: string | null
    setSelectedBandId: Dispatch<SetStateAction<string | null>>
}

export const BandsContext = createContext<BandsContextValue | undefined>(undefined)

export function useBands() {
    const context = useContext(BandsContext)
    if (context === undefined) {
        throw new Error('useBands must be used within a BandsProvider')
    }
    return context
}
