import { useState } from 'react'
import { Alert, AppBar, Box, Button, ClickAwayListener, MenuList, Toolbar, Typography } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import HomeIcon from '@mui/icons-material/Home'
import SearchIcon from '@mui/icons-material/Search'
import EventIcon from '@mui/icons-material/Event'
import { Link } from 'react-router-dom'
import { useBands } from '../contexts/bandsContext'
import BandMenu from './BandMenu'

export default function AppHeader() {
    const { selectedBandId } = useBands()
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    return (
        <AppBar position="absolute" sx={{ mb: 2 }}>
            <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, ml: 2 }}>
                    <Typography variant="h4" component={Link} to={`/`} color="primary" >
                        eChart
                    </Typography>
                    <BandMenu />
                </Box>
                <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
                    <Button color="inherit" component={Link} to={selectedBandId ? `/bands/${selectedBandId}` : '#'} disabled={!selectedBandId}>
                        <HomeIcon />  Home
                    </Button>
                    <Button color="inherit" component={Link} to={selectedBandId ? `/bands/${selectedBandId}/search` : '#'} disabled={!selectedBandId}>
                        <SearchIcon /> Search
                    </Button>
                    <Button color="inherit" component={Link} to={selectedBandId ? `/bands/${selectedBandId}/events` : '#'} disabled={!selectedBandId}>
                        <EventIcon /> Events
                    </Button>
                </Box>
                <ClickAwayListener onClickAway={() => setMobileMenuOpen(false)}>
                    <Box sx={{ position: 'relative', display: { xs: 'flex', md: 'none' } }}>
                        <Button
                            sx={{ minWidth: 0 }}
                            onClick={() => setMobileMenuOpen((open) => !open)}
                            aria-label="Toggle navigation menu"
                            aria-expanded={mobileMenuOpen}
                            aria-controls={mobileMenuOpen ? 'mobile-navigation-menu' : undefined}
                        >
                            <MenuIcon />
                        </Button>
                        {mobileMenuOpen && (
                            <MenuList
                                id="mobile-navigation-menu"
                                sx={{
                                    position: 'absolute',
                                    top: '100%',
                                    right: 0,
                                    mt: 1,
                                    zIndex: 1300,
                                    bgcolor: 'background.paper',
                                    boxShadow: 3,
                                    borderRadius: 1,
                                    minWidth: 180,
                                }}
                            >
                                <Button
                                    color="inherit"
                                    component={Link}
                                    to={selectedBandId ? `/bands/${selectedBandId}` : '#'}
                                    disabled={!selectedBandId}
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    <HomeIcon />  Home
                                </Button>
                                <Button
                                    color="inherit"
                                    component={Link}
                                    to={selectedBandId ? `/bands/${selectedBandId}/search` : '#'}
                                    disabled={!selectedBandId}
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    <SearchIcon /> Search
                                </Button>
                                <Button
                                    color="inherit"
                                    component={Link}
                                    to={selectedBandId ? `/bands/${selectedBandId}/events` : '#'}
                                    disabled={!selectedBandId}
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    <EventIcon /> Events
                                </Button>
                            </MenuList>
                        )}
                    </Box>
                </ClickAwayListener>
            </Toolbar>
        </AppBar>
    )
}
