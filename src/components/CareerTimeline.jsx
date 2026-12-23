import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { motion } from 'motion/react';
import { timeline } from '../data/education.js';

const { from, to, bars } = timeline;
const pct = (year) => ((year - from) / (to - from)) * 100;
const years = Array.from({ length: to - from }, (_, i) => from + i);

/** Study and work drawn to scale, so the overlap is visible. */
export default function CareerTimeline() {
  return (
    <Box>
      <Box sx={{ position: 'relative', pb: 4 }}>
        {years.map((y) => (
          <Box key={y} aria-hidden sx={{ position: 'absolute', left: `${pct(y)}%`, top: 0, bottom: 0, borderLeft: 1, borderColor: 'divider' }}>
            <Typography variant="body2" color="text.secondary" sx={{ position: 'absolute', bottom: 0, left: 6 }}>
              <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>{y}</Box>
              <Box component="span" sx={{ display: { sm: 'none' } }}>{`’${String(y).slice(2)}`}</Box>
            </Typography>
          </Box>
        ))}
        <Box component="ol" sx={{ position: 'relative', listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 2, py: 2 }}>
          {bars.map((bar, i) => {
            const left = pct(bar.start);
            const width = pct(bar.end) - left;
            const work = bar.kind === 'work';
            // Labels sit where there is room: from the bar's start, or ending at its end.
            const alignEnd = left > 45;
            return (
              <Box component="li" key={bar.label}>
                <Box sx={alignEnd ? { width: `${left + width}%`, textAlign: 'right' } : { pl: `${left}%` }}>
                  <Box sx={{ display: 'inline-block', bgcolor: 'background.default', px: 0.75, position: 'relative' }}>
                    <Typography variant="h4" component="span" sx={{ display: 'block' }}>{bar.label}</Typography>
                    <Typography variant="body2" component="span" color="text.secondary">{bar.dates}</Typography>
                  </Box>
                </Box>
                <Box
                  component={motion.div}
                  aria-hidden
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.25 * i, ease: [0.2, 0.7, 0.2, 1] }}
                  sx={{ ml: `${left}%`, width: `${width}%`, height: 22, mt: 0.75, transformOrigin: 'left', bgcolor: work ? 'signal.main' : 'primary.main' }}
                />
              </Box>
            );
          })}
        </Box>
      </Box>
      <Box sx={{ display: 'flex', gap: 3, mt: 2 }}>
        {[['Study', 'primary.main'], ['Work', 'signal.main']].map(([name, color]) => (
          <Box key={name} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 22, height: 12, bgcolor: color }} />
            <Typography variant="body2">{name}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
