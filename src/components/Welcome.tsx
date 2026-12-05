import { Box, Button, FormControl, InputLabel, MenuItem, Paper, Select, Typography } from '@mui/material'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAppContext } from '../appContext'

export default function Welcome() {
    const { bandId } = useParams<{ bandId: string }>()
    const { bands, chosenBandId, setChosenBandId } = useAppContext()
    const navigate = useNavigate()
    const selectedBandId = bandId ?? chosenBandId ?? ''

    const handleBandChange = (nextBandId: string) => {
        setChosenBandId(nextBandId)
        if (bandId) navigate(`/bands/${nextBandId}`, { replace: true })
    }

    return (
        <Box sx={{ maxWidth: 720, mx: 'auto', mt: 14, px: 2 }}>
            <Paper elevation={2} sx={{ p: { xs: 3, sm: 5 }, textAlign: 'left', borderRadius: 3 }}>
                <Typography variant="overline" color="primary.light" sx={{ letterSpacing: 2 }}>
                    Welcome to eChart
                </Typography>
                <Typography variant="h3" component="h1" sx={{ mt: 1, mb: 2, fontWeight: 700 }}>
                    Your music, ready to play.
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 560 }}>
                    Find sheet music for your band, or browse upcoming events and the music prepared for them.
                </Typography>
                <FormControl fullWidth sx={{ mb: 3, maxWidth: 360 }}>
                    <InputLabel id="welcome-band-label">Band</InputLabel>
                    <Select
                        labelId="welcome-band-label"
                        id="welcome-band-select"
                        value={selectedBandId}
                        label="Band"
                        onChange={event => handleBandChange(event.target.value)}
                    >
                        {bands.map(band => (
                            <MenuItem key={band.id} value={band.id}>{band.name}</MenuItem>
                        ))}
                    </Select>
                </FormControl>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                    <Button variant="contained" component={Link} to={`/bands/${selectedBandId}/search`} disabled={!selectedBandId}>
                        Find sheet music
                    </Button>
                    <Button variant="outlined" component={Link} to={`/bands/${selectedBandId}/events`} disabled={!selectedBandId}>
                        Browse events
                    </Button>
                </Box>
            </Paper>
        </Box>
    )
}