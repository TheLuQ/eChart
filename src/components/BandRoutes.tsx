import { Alert, Box, CircularProgress } from '@mui/material'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useAppContext } from '../appContext'
import App from '../App'
import Event from '../Event'
import Events from '../Events'
import Welcome from './Welcome'

export default function BandRoutes() {
    const { possibleBandIds, bandsLoaded } = useAppContext()
    const location = useLocation()
    const routeBandId = location.pathname.match(/^\/bands\/([^/]+)/)?.[1]

    if (!bandsLoaded) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 12 }}>
                <CircularProgress aria-label="Loading available bands" />
            </Box>
        )
    }

    if (possibleBandIds.length === 0) {
        return (
            <Alert severity="warning" sx={{ mt: 12, mx: 2 }}>
                No bands are available to your account. Contact an administrator if you think this is a mistake.
            </Alert>
        )
    }

    if (routeBandId && !possibleBandIds.includes(routeBandId)) {
        return <Navigate to="/" replace />
    }

    return (
        <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/bands/:bandId" element={<Welcome />} />
            <Route path="/bands/:bandId/search" element={<App />} />
            <Route path="/bands/:bandId/events" element={<Events />} />
            <Route path="/bands/:bandId/events/:eventId" element={<Event />} />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}
