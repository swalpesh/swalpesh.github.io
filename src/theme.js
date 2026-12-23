import { createTheme } from '@mui/material/styles';

// Palette: the sea-foam green of industrial control rooms, with an
// indicator-lamp yellow reserved for things that are live or selected.
const light = {
  primary: { main: '#0B5C4B', contrastText: '#FFFFFF' },
  background: { default: '#F2F6F3', paper: '#FFFFFF' },
  text: { primary: '#10302A', secondary: '#3B5650' },
  divider: '#C3D3CA',
  panel: { main: '#C2DACD', contrastText: '#10302A' },
  signal: { main: '#FFC21A', contrastText: '#10302A' },
  wire: { main: '#0B5C4B' },
};

const dark = {
  primary: { main: '#93D8BF', contrastText: '#0A211C' },
  background: { default: '#0D2621', paper: '#15352E' },
  text: { primary: '#E8F1EC', secondary: '#B0C8BE' },
  divider: '#2F554B',
  panel: { main: '#1C4A3F', contrastText: '#E8F1EC' },
  signal: { main: '#FFC21A', contrastText: '#10302A' },
  wire: { main: '#93D8BF' },
};

const display = { fontStretch: '118%', fontWeight: 700, letterSpacing: '-0.015em' };

export const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'data-mode' },
  colorSchemes: { light: { palette: light }, dark: { palette: dark } },
  shape: { borderRadius: 6 },
  typography: {
    fontFamily: '"Archivo Variable", "Helvetica Neue", Arial, sans-serif',
    h1: { ...display, fontSize: 'clamp(2.3rem, 5.4vw, 4rem)', lineHeight: 1.04, textWrap: 'balance' },
    h2: { ...display, fontSize: 'clamp(1.6rem, 3.2vw, 2.3rem)', lineHeight: 1.15, textWrap: 'balance' },
    h3: { ...display, fontSize: '1.3rem', lineHeight: 1.3, letterSpacing: 0 },
    h4: { fontSize: '1.05rem', fontWeight: 650, lineHeight: 1.4 },
    subtitle1: { fontSize: 'clamp(1.1rem, 1.6vw, 1.3rem)', lineHeight: 1.5 },
    body1: { fontSize: '1.05rem', lineHeight: 1.65 },
    body2: { fontSize: '0.95rem', lineHeight: 1.55 },
    button: { textTransform: 'none', fontWeight: 600, fontSize: '1rem' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollPaddingTop: 96 },
        a: { color: 'inherit' },
        ':focus-visible': { outline: '3px solid var(--mui-palette-signal-main)', outlineOffset: 2 },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { sizeLarge: { padding: '10px 22px', fontSize: '1rem' } },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiChip: { styleOverrides: { root: { borderRadius: 4, fontSize: '0.9rem' } } },
    MuiContainer: { defaultProps: { maxWidth: 'lg' } },
  },
});
