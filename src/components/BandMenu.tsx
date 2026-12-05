import { useEffect, useState } from 'react'
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material'
import { Button, Menu, MenuItem } from '@mui/material'
import { useLocation, useNavigate } from 'react-router-dom'
import { useBands } from '../contexts/bandsContext'

export default function BandMenu() {
    const { bands, areBandsLoaded, selectedBandId, setSelectedBandId } = useBands()
    const [anchorElement, setAnchorElement] = useState<HTMLElement | null>(null)
    const location = useLocation()
    const navigate = useNavigate()
    const menuOpen = Boolean(anchorElement)

    useEffect(() => {
        if (!areBandsLoaded) return

        const routeBandId = location.pathname.match(/^\/bands\/([^/]+)/)?.[1]
        if (routeBandId && bands.some(band => band.id === routeBandId)) {
            setSelectedBandId(routeBandId)
        } else if (bands.length === 0) {
            setSelectedBandId(null)
        }
    }, [bands, areBandsLoaded, location.pathname, setSelectedBandId])

    const selectedBand = bands.find(band => band.id === selectedBandId)

    const handleSelect = (bandId: string) => {
        setSelectedBandId(bandId)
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
                disabled={bands.length === 0}
            >
                {selectedBand?.name ?? selectedBandId ?? (areBandsLoaded ? 'Choose band' : 'Loading bands…')}
            </Button>
            <Menu
                anchorEl={anchorElement}
                open={menuOpen}
                onClose={() => setAnchorElement(null)}
                slotProps={{ list: { 'aria-label': 'Available bands' } }}
            >
                {bands.map(band => {
                    return (
                        <MenuItem
                            key={band.id}
                            selected={band.id === selectedBandId}
                            onClick={() => handleSelect(band.id)}
                        >
                            {band.name}
                        </MenuItem>
                    )
                })}
            </Menu>
        </>
    )
}
