import { useState, type FormEvent } from 'react'
import { Alert, Box, Button, Divider, Stack, TextField } from '@mui/material'
import FacebookIcon from '@mui/icons-material/Facebook'
import GoogleIcon from '@mui/icons-material/Google'
import { useAuth } from '../contexts/authContext'

export default function LoginForm() {
    const { signIn, signInWithGoogle, signInWithFacebook } = useAuth()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState<string | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

    const run = async (action: () => Promise<void>) => {
        setError(null)
        setIsSubmitting(true)
        try {
            await action()
        } catch {
            setError('Sign-in failed. Please check your details and try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault()
        void run(() => signIn(email, password))
    }

    return (
        <Box sx={{ maxWidth: 360 }}>
            <Stack spacing={1.5}>
                <Button
                    variant="outlined"
                    startIcon={<GoogleIcon />}
                    disabled={isSubmitting}
                    onClick={() => void run(signInWithGoogle)}
                >
                    Continue with Google
                </Button>
                <Button
                    variant="outlined"
                    startIcon={<FacebookIcon />}
                    disabled={isSubmitting}
                    onClick={() => void run(signInWithFacebook)}
                >
                    Continue with Facebook
                </Button>
            </Stack>
            <Divider sx={{ my: 3 }}>or</Divider>
            <Box component="form" onSubmit={handleSubmit}>
                <Stack spacing={2}>
                    <TextField
                        label="Email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={event => setEmail(event.target.value)}
                        required
                        fullWidth
                    />
                    <TextField
                        label="Password"
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        onChange={event => setPassword(event.target.value)}
                        required
                        fullWidth
                    />
                    {error && <Alert severity="error">{error}</Alert>}
                    <Button type="submit" variant="contained" disabled={isSubmitting}>
                        Log in
                    </Button>
                </Stack>
            </Box>
        </Box>
    )
}
