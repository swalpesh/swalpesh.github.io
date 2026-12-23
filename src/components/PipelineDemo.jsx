import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import ApprovalIcon from '@mui/icons-material/HowToRegOutlined';
import CheckIcon from '@mui/icons-material/CheckCircle';
import PendingIcon from '@mui/icons-material/RadioButtonUnchecked';
import PlayIcon from '@mui/icons-material/PlayArrow';
import ReplayIcon from '@mui/icons-material/Replay';
import { motion } from 'motion/react';

const stages = [
  { name: 'Unit tests', detail: 'GitHub Actions runs the tests' },
  { name: 'Build', detail: 'Front-end and back-end images are built' },
  { name: 'Push', detail: 'Images are pushed to Amazon ECR' },
  { name: 'Dev', detail: 'Deployed to Dev on EKS' },
  { name: 'Test', detail: 'Deployed to Test on EKS' },
  { name: 'Prod', detail: 'Deployed to Prod after approval' },
];
const PROD = stages.length - 1;

/** A walk-through of the CI/CD flow. step = -1 idle, 0..5 running, 6 done. */
export default function PipelineDemo() {
  const [step, setStep] = useState(-1);
  const [approved, setApproved] = useState(false);
  const waiting = step === PROD && !approved;
  const done = step > PROD;

  useEffect(() => {
    if (step < 0 || done || waiting) return undefined;
    const timer = setTimeout(() => setStep(step + 1), 1100);
    return () => clearTimeout(timer);
  }, [step, done, waiting]);

  const start = () => { setApproved(false); setStep(0); };

  let status = 'Run the pipeline to follow a change from commit to production.';
  if (waiting) status = 'Waiting for approval. Nothing reaches Prod until someone approves it.';
  else if (done) status = 'Released to Prod. Build and deploy status is posted to Slack.';
  else if (step >= 0) status = `${stages[step].detail}.`;

  return (
    <Box>
      <Box
        component="ol"
        sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 1.5, gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)', md: 'repeat(6, 1fr)' } }}
      >
        {stages.map((stage, i) => {
          const finished = step > i;
          const active = step === i;
          return (
            <Box
              component="li"
              key={stage.name}
              sx={{
                position: 'relative', overflow: 'hidden', p: 2, minHeight: { md: 168 }, borderRadius: 1,
                bgcolor: 'background.paper', color: 'text.primary', border: 1.5, borderColor: active ? 'signal.main' : 'wire.main',
              }}
            >
              <Box
                component={motion.div}
                aria-hidden
                initial={false}
                animate={{ scaleX: finished ? 1 : active && !waiting ? 0.9 : 0 }}
                transition={{ duration: active ? 1.1 : 0.2, ease: 'linear' }}
                sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 6, bgcolor: 'signal.main', transformOrigin: 'left' }}
              />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', minHeight: 26 }}>
                <Typography variant="h3">{stage.name}</Typography>
                {finished && <CheckIcon color="primary" titleAccess="Done" />}
                {active && !waiting && <CircularProgress size={22} aria-label="Running" />}
                {active && waiting && <ApprovalIcon titleAccess="Waiting for approval" />}
                {step < i && <PendingIcon sx={{ opacity: 0.4 }} titleAccess="Not started" />}
              </Box>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>{stage.detail}</Typography>
            </Box>
          );
        })}
      </Box>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2, mt: 3 }}>
        {waiting ? (
          <Button size="large" variant="contained" color="signal" startIcon={<ApprovalIcon />} onClick={() => setApproved(true)}>
            Approve release
          </Button>
        ) : (
          <Button size="large" variant="contained" startIcon={done ? <ReplayIcon /> : <PlayIcon />} disabled={step >= 0 && !done} onClick={start}>
            {done ? 'Run again' : 'Run the pipeline'}
          </Button>
        )}
        <Typography aria-live="polite" sx={{ flex: '1 1 260px' }}>{status}</Typography>
      </Box>
      <Typography variant="body2" sx={{ mt: 2 }}>
        This is a simulation of the workflow. The real one lives in the repository.
      </Typography>
    </Box>
  );
}
