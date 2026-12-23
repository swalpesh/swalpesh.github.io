import { useState } from 'react';
import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { AnimatePresence, motion } from 'motion/react';
import { PageHeader, Section } from '../components/Page.jsx';
import { skillGroups } from '../data/skills.js';

const all = skillGroups.flatMap((g) => g.skills);

export default function Skills() {
  const [selected, setSelected] = useState('Terraform');
  const skill = all.find((s) => s.name === selected);

  return (
    <>
      <PageHeader
        title="Skills, and where I used them"
        intro="Select a filled skill to see the job or project behind it."
      />
      <Section>
        <Box sx={{ display: 'grid', gap: { xs: 3, md: 7 }, gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'minmax(0,1fr) 380px' } }}>
          <Box sx={{ order: { xs: 2, md: 1 } }}>
            {skillGroups.map((g) => (
              <Box component="section" key={g.name} sx={{ pb: 3.5, mb: 3.5, borderBottom: 1, borderColor: 'divider', '&:last-child': { border: 0, m: 0, p: 0 } }}>
                <Typography variant="h3" component="h2" sx={{ mb: 2 }}>{g.name}</Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25 }}>
                  {g.skills.map((s) => {
                    const on = s.name === selected;
                    if (!s.used.length) return <Chip key={s.name} label={s.name} variant="outlined" sx={{ height: 40, fontSize: '1rem' }} />;
                    return (
                      <Chip
                        key={s.name}
                        label={s.name}
                        clickable
                        aria-pressed={on}
                        onClick={() => setSelected(s.name)}
                        sx={{
                          height: 40, fontSize: '1rem', fontWeight: on ? 700 : 500,
                          bgcolor: on ? 'signal.main' : 'panel.main', color: on ? 'signal.contrastText' : 'panel.contrastText',
                          '&:hover, &.Mui-focusVisible': { bgcolor: 'signal.main', color: 'signal.contrastText' },
                        }}
                      />
                    );
                  })}
                </Box>
              </Box>
            ))}
          </Box>

          <Box sx={{ order: { xs: 1, md: 2 } }}>
            <Paper
              variant="outlined"
              aria-live="polite"
              sx={{ position: { md: 'sticky' }, top: 104, p: 3, borderColor: 'wire.main', borderWidth: 1.5, minHeight: { md: 380 } }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={selected} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }}>
                  <Typography variant="h2" component="p">{skill.name}</Typography>
                  <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mt: 2 }}>
                    {skill.used.map((u) => (
                      <Box component="li" key={u.to} sx={{ py: 1.5, borderTop: 1, borderColor: 'divider' }}>
                        <Typography component={Link} to={u.to} sx={{ fontWeight: 650 }}>{u.label}</Typography>
                        <Typography variant="body2" color="text.secondary">{u.how}</Typography>
                      </Box>
                    ))}
                  </Box>
                </motion.div>
              </AnimatePresence>
            </Paper>
          </Box>
        </Box>
      </Section>
    </>
  );
}
