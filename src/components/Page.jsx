import { useEffect } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { profile } from '../data/profile.js';

export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${profile.name}` : `${profile.name}, software engineer`;
  }, [title]);
}

// Shared header band for every inner page.
export function PageHeader({ title, intro, children }) {
  useTitle(title);
  return (
    <Box sx={{ bgcolor: 'panel.main', color: 'panel.contrastText', pt: { xs: 5, md: 9 }, pb: { xs: 4, md: 6 } }}>
      <Container>
        <Typography variant="h1" sx={{ maxWidth: '18em' }}>{title}</Typography>
        {intro && (
          <Typography variant="subtitle1" sx={{ mt: 2.5, maxWidth: '40em' }}>{intro}</Typography>
        )}
        {children}
      </Container>
    </Box>
  );
}

export function Section({ title, children, ...props }) {
  return (
    <Box component="section" {...props} sx={{ py: { xs: 5, md: 8 }, ...props.sx }}>
      <Container>
        {title && <Typography variant="h2" sx={{ mb: { xs: 3, md: 4 } }}>{title}</Typography>}
        {children}
      </Container>
    </Box>
  );
}
