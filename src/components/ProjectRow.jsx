import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import GitHubIcon from '@mui/icons-material/GitHub';

export default function ProjectRow({ project }) {
  const to = `/projects/${project.slug}`;
  return (
    <Box
      component="article"
      sx={{
        display: 'grid', gap: { xs: 2, md: 6 }, py: { xs: 3.5, md: 5 }, borderTop: 1, borderColor: 'divider',
        gridTemplateColumns: { xs: '1fr', md: '1.25fr 1fr' },
      }}
    >
      <Box>
        <Typography variant="h2" component="h3">
          <Box component={Link} to={to} sx={{ textDecoration: 'none', backgroundImage: 'linear-gradient(var(--mui-palette-signal-main), var(--mui-palette-signal-main))', backgroundRepeat: 'no-repeat', backgroundPosition: '0 100%', backgroundSize: '0% 5px', transition: 'background-size .35s', '&:hover, &:focus-visible': { backgroundSize: '100% 5px' } }}>
            {project.name}
          </Box>
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" sx={{ mt: 1.5, maxWidth: '34em' }}>{project.summary}</Typography>
      </Box>
      <Box>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {project.stack.map((t) => <Chip key={t} label={t} variant="outlined" />)}
        </Box>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mt: 3 }}>
          <Button component={Link} to={to} variant="contained" aria-label={`See how ${project.shortName} works`}>See how it works</Button>
          <Button href={project.repo} target="_blank" rel="noreferrer" startIcon={<GitHubIcon />} aria-label={`${project.shortName} code on GitHub`}>Code on GitHub</Button>
        </Box>
      </Box>
    </Box>
  );
}
