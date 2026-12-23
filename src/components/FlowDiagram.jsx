import { useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import PauseIcon from '@mui/icons-material/Pause';
import PlayIcon from '@mui/icons-material/PlayArrow';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const DESKTOP = { w: 176, h: 66 };
const MOBILE = { w: 158, h: 64 };

// A curved wire that leaves and enters on whichever sides face each other.
function wire(a, b, { w, h }) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  if (Math.abs(dx) >= w) {
    const dir = Math.sign(dx);
    const [x1, y1] = [a.x + (dir > 0 ? w : 0), a.y + h / 2];
    const [x2, y2] = [b.x + (dir > 0 ? 0 : w), b.y + h / 2];
    // Stacked mobile layout: go down rather than squeeze through a narrow gap.
    if (Math.abs(x2 - x1) > 30 || dy === 0) {
      const mid = (x1 + x2) / 2;
      return `M${x1} ${y1} C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}`;
    }
  }
  const down = dy > 0;
  const [x1, y1] = [a.x + w / 2, a.y + (down ? h : 0)];
  const [x2, y2] = [b.x + w / 2, b.y + (down ? 0 : h)];
  const mid = (y1 + y2) / 2;
  return `M${x1} ${y1} C${x1} ${mid} ${x2} ${mid} ${x2} ${y2}`;
}

/**
 * Interactive architecture diagram. Data moves along the wires, and selecting
 * a part explains it below.
 */
export default function FlowDiagram({ system, label }) {
  const mobile = useMediaQuery('(max-width:899px)', { noSsr: true });
  const reduced = useReducedMotion();
  const svg = useRef(null);
  const [selected, setSelected] = useState(system.nodes[0].id);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) svg.current?.pauseAnimations();
    else svg.current?.unpauseAnimations();
  }, [paused]);

  const size = mobile ? MOBILE : DESKTOP;
  const [vw, vh] = mobile ? system.mobileSize : system.size;
  const nodes = system.nodes.map((n) => ({ ...n, x: mobile ? n.mx : n.x, y: mobile ? n.my : n.y }));
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const current = byId[selected];

  return (
    <Box>
      <Box
        component="svg"
        ref={svg}
        viewBox={`0 0 ${vw} ${vh}`}
        role="group"
        aria-label={label}
        sx={{
          display: 'block', width: '100%', height: 'auto', overflow: 'visible', mx: 'auto',
          maxWidth: mobile ? 480 : 'none',
          fontFamily: 'inherit',
          '& .node': { cursor: 'pointer', outline: 'none' },
          '& .node rect': {
            fill: 'var(--mui-palette-background-paper)', stroke: 'var(--mui-palette-wire-main)', strokeWidth: 1.5,
            transition: 'fill .2s, stroke-width .2s',
          },
          '& .node text': { fill: 'var(--mui-palette-text-primary)', pointerEvents: 'none' },
          '& .node .sub': { fill: 'var(--mui-palette-text-secondary)' },
          '& .node:hover rect': { strokeWidth: 3 },
          '& .node:focus-visible rect': { strokeWidth: 4 },
          '& .node.on rect': { fill: 'var(--mui-palette-signal-main)' },
          '& .node.on text': { fill: '#10302A' },
        }}
      >
        {system.edges.map(([from, to], i) => {
          const d = wire(byId[from], byId[to], size);
          const lit = from === selected || to === selected;
          return (
            <g key={`${from}-${to}-${mobile}`}>
              <motion.path
                d={d}
                fill="none"
                stroke="var(--mui-palette-wire-main)"
                strokeWidth={lit ? 3.5 : 1.75}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, delay: 0.12 * i }}
              />
              {!reduced && (
                <circle r="5" fill="var(--mui-palette-signal-main)" stroke="#10302A" strokeWidth="1.5" opacity="0">
                  <set attributeName="opacity" to="1" begin={`${1.2 + i * 0.35}s`} />
                  <animateMotion dur="2.4s" begin={`${1.2 + i * 0.35}s`} repeatCount="indefinite" path={d} />
                </circle>
              )}
            </g>
          );
        })}

        {nodes.map((n) => (
          <g
            key={n.id}
            className={`node${n.id === selected ? ' on' : ''}`}
            transform={`translate(${n.x} ${n.y})`}
            role="button"
            tabIndex={0}
            aria-pressed={n.id === selected}
            aria-label={`${n.label}: ${n.sub}`}
            onClick={() => setSelected(n.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelected(n.id);
              }
            }}
          >
            <rect width={size.w} height={size.h} rx="5" />
            <text x="14" y={size.h / 2 - 4} fontSize={mobile ? 16 : 18} fontWeight="700">{n.label}</text>
            <text className="sub" x="14" y={size.h / 2 + 16} fontSize={mobile ? 13 : 14}>{n.sub}</text>
          </g>
        ))}
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mt: 3, pt: 2.5, borderTop: 2, borderColor: 'wire.main' }}>
        <Box aria-live="polite" sx={{ flex: 1, minHeight: { xs: 148, md: 84 } }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selected}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <Typography variant="h3" component="p">{current.title}</Typography>
              <Typography sx={{ mt: 0.5, maxWidth: '46em' }}>{current.text}</Typography>
            </motion.div>
          </AnimatePresence>
        </Box>
        {!reduced && (
          <Tooltip title={paused ? 'Play animation' : 'Pause animation'}>
            <IconButton color="inherit" aria-label={paused ? 'Play animation' : 'Pause animation'} onClick={() => setPaused(!paused)}>
              {paused ? <PlayIcon /> : <PauseIcon />}
            </IconButton>
          </Tooltip>
        )}
      </Box>
    </Box>
  );
}
