import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { motion } from 'motion/react';
import { fixes } from '../data/experience.js';

/** Problem on the left, what was done, and a result marked with a lamp that lights. */
export default function FixesTable() {
  return (
    <Box sx={{ borderTop: 2, borderColor: 'text.primary' }}>
      {fixes.map((fix) => (
        <Box
          key={fix.problem}
          sx={{
            display: 'grid', gap: { xs: 1, md: 4 }, py: 3, borderBottom: 1, borderColor: 'divider',
            gridTemplateColumns: { xs: '1fr', md: '1.1fr 1.5fr 1.1fr' }, alignItems: 'baseline',
          }}
        >
          <Typography variant="h3">{fix.problem}</Typography>
          <Typography color="text.secondary">{fix.action}</Typography>
          <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'baseline' }}>
            <Box
              component={motion.span}
              aria-hidden
              initial={{ backgroundColor: 'rgba(255,194,26,0)' }}
              whileInView={{ backgroundColor: 'rgba(255,194,26,1)' }}
              viewport={{ once: true, amount: 1 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              sx={{ width: 14, height: 14, flex: 'none', borderRadius: '50%', border: 1.5, borderColor: 'text.primary', transform: 'translateY(1px)' }}
            />
            <Typography sx={{ fontWeight: 650 }}>{fix.result}</Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
}
