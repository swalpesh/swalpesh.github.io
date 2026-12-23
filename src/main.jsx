import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { MotionConfig } from 'motion/react';
import '@fontsource-variable/archivo/wdth.css';
import { theme } from './theme.js';
import App from './App.jsx';

// "embed" mode builds a single-page preview that cannot use real URLs.
const embedded = import.meta.env.MODE === 'embed';
const Router = embedded ? MemoryRouter : BrowserRouter;
const routerProps = embedded ? {} : { basename: import.meta.env.BASE_URL };

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme} defaultMode="system">
      <CssBaseline />
      <MotionConfig reducedMotion="user">
        <Router {...routerProps}>
          <App />
        </Router>
      </MotionConfig>
    </ThemeProvider>
  </StrictMode>,
);
