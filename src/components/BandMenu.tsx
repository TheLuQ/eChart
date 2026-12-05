import { useEffect, useState } from 'react'
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material'
import { Button, Menu, MenuItem } from '@mui/material'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAppContext, type Band } from '../appContext'

export default function BandMenu() {
    const {
        bands,
        setBands,
        possibleBandIds,
        setPossibleBandIds,
        bandsLoaded,
        setBandsLoaded,
        chosenBandId,
        setChosenBandId,
    } = useAppContext()
    const [anchorElement, setAnchorElement] = useState<HTMLElement | null>(null)
    const location = useLocation()
    const navigate = useNavigate()
    const menuOpen = Boolean(anchorElement)

    useEffect(() => {
        let isActive = true

        fetch('/api/bands')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Could not load bands')
                }
                return response.json() as Promise<Band[]>
            })
            .then(availableBands => {
                if (!isActive) return
                setBands(availableBands)
                setPossibleBandIds(availableBands.map(band => band.id))
                setBandsLoaded(true)
            })
            .catch(() => {
                if (isActive) {
                    setBands([])
                    setPossibleBandIds([])
                    setBandsLoaded(true)
                }
            })

        return () => {
            isActive = false
        }
    }, [setBands, setBandsLoaded, setPossibleBandIds])

    useEffect(() => {
        if (!bandsLoaded) return

        const routeBandId = location.pathname.match(/^\/bands\/([^/]+)/)?.[1]
        if (routeBandId && possibleBandIds.includes(routeBandId)) {
            setChosenBandId(routeBandId)
        } else if (possibleBandIds.length === 0) {
            setChosenBandId(null)
        }
    }, [bandsLoaded, location.pathname, possibleBandIds, setChosenBandId])

    const selectedBand = bands.find(band => band.id === chosenBandId)

    const handleSelect = (bandId: string) => {
        setChosenBandId(bandId)
        setAnchorElement(null)
        navigate(`/bands/${bandId}`)
    }

    return (
        <>
            <Button
                color="inherit"
                aria-label="Choose band"
                aria-haspopup="menu"
                aria-expanded={menuOpen ? 'true' : undefined}
                onClick={event => setAnchorElement(event.currentTarget)}
                endIcon={menuOpen ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                disabled={possibleBandIds.length === 0}
            >
                {selectedBand?.name ?? chosenBandId ?? (bandsLoaded ? 'Choose band' : 'Loading bands…')}
            </Button>
            <Menu
                anchorEl={anchorElement}
                open={menuOpen}
                onClose={() => setAnchorElement(null)}
                slotProps={{ list: { 'aria-label': 'Available bands' } }}
            >
                {possibleBandIds.map(bandId => {
                    const band = bands.find(candidate => candidate.id === bandId)
                    return (
                        <MenuItem
                            key={bandId}
                            selected={bandId === chosenBandId}
                            onClick={() => handleSelect(bandId)}
                        >
                            {band?.name ?? bandId}
                        </MenuItem>
                    )
                })}
            </Menu>
        </>
    )
}
