import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import Toolbar from '@mui/material/Toolbar';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { useColorScheme } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import DarkModeIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeIcon from '@mui/icons-material/LightModeOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import { navLinks, profile } from '../data/profile.js';

function ModeToggle() {
  const { mode, systemMode, setMode } = useColorScheme();
  const isDark = (mode === 'system' ? systemMode : mode) === 'dark';
  const label = isDark ? 'Use light theme' : 'Use dark theme';
  return (
    <Tooltip title={label}>
      <IconButton aria-label={label} color="inherit" onClick={() => setMode(isDark ? 'light' : 'dark')}>
        {isDark ? <LightModeIcon /> : <DarkModeIcon />}
      </IconButton>
    </Tooltip>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <AppBar
      position="sticky"
      color="default"
      elevation={0}
      sx={{ bgcolor: 'background.default', color: 'text.primary', borderBottom: 1, borderColor: 'divider' }}
    >
      <Container>
        <Toolbar disableGutters sx={{ gap: 0.5 }}>
          <Typography
            component={Link}
            to="/"
            variant="h3"
            sx={{ textDecoration: 'none', mr: 'auto', whiteSpace: 'nowrap', fontSize: '1.15rem' }}
          >
            {profile.name}
          </Typography>

          <Box component="nav" aria-label="Main" sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }}>
            {navLinks.map((link) => (
              <Button
                key={link.to}
                component={NavLink}
                to={link.to}
                color="inherit"
                sx={{
                  px: 1.5,
                  borderRadius: 0,
                  minHeight: 64,
                  boxShadow: 'inset 0 0 0 transparent',
                  transition: 'box-shadow .2s',
                  '&:hover': { bgcolor: 'transparent', boxShadow: 'inset 0 -4px 0 var(--mui-palette-panel-main)' },
                  '&.active': { boxShadow: 'inset 0 -4px 0 var(--mui-palette-signal-main)' },
                }}
              >
                {link.label}
              </Button>
            ))}
          </Box>

          <ModeToggle />
          <IconButton
            aria-label="Open menu"
            color="inherit"
            onClick={() => setOpen(true)}
            sx={{ display: { md: 'none' }, mr: -1 }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{ paper: { sx: { width: 'min(320px, 85vw)', bgcolor: 'panel.main', color: 'panel.contrastText' } } }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1 }}>
          <IconButton aria-label="Close menu" color="inherit" onClick={() => setOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Box>
        <List component="nav" aria-label="Main">
          {[{ label: 'Home', to: '/' }, ...navLinks].map((link) => (
            <ListItemButton
              key={link.to}
              component={NavLink}
              to={link.to}
              end
              onClick={() => setOpen(false)}
              sx={{ px: 3, py: 1.5, '&.active': { boxShadow: 'inset 6px 0 0 var(--mui-palette-signal-main)' } }}
            >
              <Typography variant="h3" component="span">{link.label}</Typography>
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </AppBar>
  );
}
