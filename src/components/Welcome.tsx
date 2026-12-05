import { Alert, Box, Button, Divider, FormControl, InputLabel, MenuItem, Paper, Select, Typography } from '@mui/material'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../contexts/authContext'
import { useBands } from '../contexts/bandsContext'
import LoginForm from './LoginForm'

export default function Welcome() {
    const { bandId } = useParams<{ bandId: string }>()
    const { user } = useAuth()
    const { bands, selectedBandId, setSelectedBandId } = useBands()
    const navigate = useNavigate()
    const currentBandId = bandId ?? selectedBandId ?? ''

    const handleBandChange = (nextBandId: string) => {
        setSelectedBandId(nextBandId)
        if (bandId) navigate(`/bands/${nextBandId}`, { replace: true })
    }

    return (
        <Box sx={{ maxWidth: user ? 720 : 960, mx: 'auto', mt: 14, px: 2 }}>
            <Paper
                elevation={2}
                sx={{
                    p: { xs: 3, sm: 5 },
                    textAlign: 'left',
                    borderRadius: 3,
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    gap: { xs: 3, md: 5 },
                }}
            >
                <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="overline" color="primary.light" sx={{ letterSpacing: 2 }}>
                        Welcome to eChart
                    </Typography>
                    <Typography variant="h3" component="h1" sx={{ mt: 1, mb: 2, fontWeight: 700 }}>
                        Your music, ready to play.
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 560 }}>
                        Find sheet music for your band, or browse upcoming events and the music prepared for them.
                    </Typography>
                    {!user ? null : bands.length === 0 ? (
                        <Alert severity="warning">
                            No bands are available to your account. Contact an administrator if you think this is a mistake.
                        </Alert>
                    ) : (
                        <>
                            <FormControl fullWidth sx={{ mb: 3, maxWidth: 360 }}>
                                <InputLabel id="welcome-band-label">Band</InputLabel>
                                <Select
                                    labelId="welcome-band-label"
                                    id="welcome-band-select"
                                    value={currentBandId}
                                    label="Band"
                                    onChange={event => handleBandChange(event.target.value)}
                                >
                                    {bands.map(band => (
                                        <MenuItem key={band.id} value={band.id}>{band.name}</MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                                <Button variant="contained" component={Link} to={`/bands/${currentBandId}/search`} disabled={!currentBandId}>
                                    Find sheet music
                                </Button>
                                <Button variant="outlined" component={Link} to={`/bands/${currentBandId}/events`} disabled={!currentBandId}>
                                    Browse events
                                </Button>
                            </Box>
                        </>
                    )}
                </Box>
                {!user && (
                    <>
                        <Divider orientation="vertical" flexItem sx={{ display: { xs: 'none', md: 'block' } }} />
                        <Divider sx={{ display: { xs: 'block', md: 'none' } }} />
                        <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <LoginForm />
                        </Box>
                    </>
                )}
            </Paper>
        </Box>
    )
}