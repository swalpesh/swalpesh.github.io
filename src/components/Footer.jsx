import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import EmailIcon from '@mui/icons-material/EmailOutlined';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { profile } from '../data/profile.js';

const links = [
  { label: 'Email', href: `mailto:${profile.email}`, Icon: EmailIcon },
  { label: 'LinkedIn', href: profile.linkedin, Icon: LinkedInIcon },
  { label: 'GitHub', href: profile.github, Icon: GitHubIcon },
];

export default function Footer() {
  return (
    <Box component="footer" sx={{ borderTop: 1, borderColor: 'divider', py: 3 }}>
      <Container sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2 }}>
        <Typography variant="body2" color="text.secondary" sx={{ mr: 'auto' }}>
          {profile.name}, {profile.location}. {profile.relocation}.
        </Typography>
        <Box>
          {links.map(({ label, href, Icon }) => (
            <Tooltip key={label} title={label}>
              <IconButton component={Link} href={href} aria-label={label} color="inherit" target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                <Icon />
              </IconButton>
            </Tooltip>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
