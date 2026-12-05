import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import { createTheme, CssBaseline, ThemeProvider } from '@mui/material'
import { AppContextProvider } from './Context.tsx'
import AppHeader from './components/AppHeader.tsx'
import BandRoutes from './components/BandRoutes.tsx'

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
  },
})

createRoot(document.getElementById('root')!).render(
  <ThemeProvider theme={darkTheme}>
    <CssBaseline />
    <StrictMode>
      <AppContextProvider>
        <BrowserRouter>
          <AppHeader />
          <BandRoutes />
        </BrowserRouter>
      </AppContextProvider>
    </StrictMode>
  </ThemeProvider>,
)
