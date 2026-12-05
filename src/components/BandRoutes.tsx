import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import { Navigate, Outlet, Route, Routes, useParams } from 'react-router-dom'
import { useBands } from '../contexts/bandsContext'
import { useAuth } from '../contexts/authContext'
import App from '../App'
import Event from '../Event'
import Events from '../Events'
import Welcome from './Welcome'

// Guards every /bands/:bandId/** route. This is a UX layer only:
// the backend must verify the token and band membership on each request.
function RequireBandAccess() {
    const { user } = useAuth()
    const { bands } = useBands()
    const { bandId } = useParams<{ bandId: string }>()

    if (!user) {
        return <Navigate to="/" replace />
    }

    if (bands.length === 0) {
        return (
            <Alert severity="warning" sx={{ mt: 12, mx: 2 }}>
                No bands are available to your account. Contact an administrator if you think this is a mistake.
            </Alert>
        )
    }

    if (!bands.some(band => band.id === bandId)) {
        return <Navigate to="/" replace />
    }

    return <Outlet />
}

export default function BandRoutes() {
    const { isAuthLoading } = useAuth()
    const { areBandsLoaded } = useBands()

    if (isAuthLoading || !areBandsLoaded) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 12 }}>
                <CircularProgress aria-label="Loading available bands" />
            </Box>
        )
    }

    return (
        <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/bands/:bandId" element={<RequireBandAccess />}>
                <Route index element={<Welcome />} />
                <Route path="search" element={<App />} />
                <Route path="events" element={<Events />} />
                <Route path="events/:eventId" element={<Event />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}
