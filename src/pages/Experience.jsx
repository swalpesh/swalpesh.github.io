import { useRef } from 'react';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { motion, useScroll, useSpring } from 'motion/react';
import { PageHeader } from '../components/Page.jsx';
import { roles } from '../data/experience.js';

function Role({ role }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  return (
    <Box
      component="article"
      id={role.id}
      ref={ref}
      sx={{ position: 'relative', display: 'grid', gap: { xs: 3, md: 7 }, gridTemplateColumns: { xs: '1fr', md: '340px 1fr' }, py: { xs: 5, md: 8 }, borderBottom: 1, borderColor: 'divider', '&:last-of-type': { borderBottom: 0 } }}
    >
      <Box sx={{ position: { md: 'sticky' }, top: 104, alignSelf: 'start' }}>
        <Typography variant="h2">{role.title}</Typography>
        <Typography sx={{ mt: 1.5, fontWeight: 650 }}>{role.company}</Typography>
        <Typography color="text.secondary">{role.place}</Typography>
        <Typography color="text.secondary">{role.dates}</Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mt: 2.5 }}>
          {role.stack.map((t) => <Chip key={t} label={t} size="small" variant="outlined" />)}
        </Box>
      </Box>

      <Box sx={{ position: 'relative', pl: { xs: 3, md: 5 } }}>
        {/* The rail fills as you read through the role. */}
        <Box aria-hidden sx={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, bgcolor: 'panel.main' }}>
          <Box component={motion.div} style={{ scaleY: progress }} sx={{ width: 1, height: 1, bgcolor: 'signal.main', transformOrigin: 'top' }} />
        </Box>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, maxWidth: '34em' }}>{role.product}</Typography>
        {role.groups.map((g) => (
          <Box key={g.name} sx={{ mt: 4 }}>
            <Typography variant="h3">{g.name}</Typography>
            <Box component="ul" sx={{ m: 0, mt: 1.5, pl: 2.5, display: 'grid', gap: 1.25, maxWidth: '44em' }}>
              {g.points.map((p) => <Typography component="li" key={p}>{p}</Typography>)}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default function Experience() {
  return (
    <>
      <PageHeader
        title="Three years building and running systems at IPQS"
        intro="I joined as an intern on the company’s CRM and moved on to an IoT platform that monitors energy at 40+ industrial sites."
      />
      <Container>
        {roles.map((r) => <Role key={r.id} role={r} />)}
      </Container>
    </>
  );
}
