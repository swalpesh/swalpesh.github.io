import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import FixesTable from '../components/FixesTable.jsx';
import FlowDiagram from '../components/FlowDiagram.jsx';
import ProjectRow from '../components/ProjectRow.jsx';
import ResumeButton from '../components/ResumeButton.jsx';
import { Section, useTitle } from '../components/Page.jsx';
import { iotSystem } from '../data/experience.js';
import { projects } from '../data/projects.js';
import { profile } from '../data/profile.js';

export default function Home() {
  useTitle();
  return (
    <>
      <Box sx={{ bgcolor: 'panel.main', color: 'panel.contrastText', pt: { xs: 5, md: 7 }, pb: { xs: 4, md: 5 } }}>
        <Container>
          <Typography variant="h1" sx={{ maxWidth: '17em' }}>
            I build web applications and the cloud infrastructure that runs them
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'flex-end', justifyContent: 'space-between', mt: 2.5 }}>
            <Typography variant="subtitle1" sx={{ maxWidth: '35em', flex: '1 1 340px' }}>
              I’m Swalpesh, a software engineer with 3 years of experience in React, Node.js, AWS and Kubernetes. I’m based in {profile.location} and open to relocation.
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
              <Button component={Link} to="/projects" size="large" variant="contained">View projects</Button>
              <ResumeButton />
            </Box>
          </Box>

          <Box sx={{ mt: { xs: 4, md: 5 } }}>
            <Typography sx={{ mb: 2.5, maxWidth: '46em' }}>
              This is the energy monitoring platform I worked on at IPQS. Select any part to see what I did there.
            </Typography>
            <FlowDiagram system={iotSystem} label="IoT energy monitoring platform" />
          </Box>
        </Container>
      </Box>

      <Section title="Problems I fixed in production">
        <FixesTable />
        <Button component={Link} to="/experience" size="large" variant="outlined" sx={{ mt: 4 }}>View full experience</Button>
      </Section>

      <Section title="Recent projects" sx={{ pt: { xs: 2, md: 3 } }}>
        {projects.map((p) => <ProjectRow key={p.slug} project={p} />)}
      </Section>

      <Box sx={{ bgcolor: 'panel.main', color: 'panel.contrastText', py: { xs: 5, md: 7 } }}>
        <Container sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ flex: '1 1 340px' }}>
            <Typography variant="h2">Looking for a full-stack or cloud engineer?</Typography>
            <Typography variant="subtitle1" sx={{ mt: 1 }}>I’m looking for software engineering, DevOps and cloud roles.</Typography>
          </Box>
          <Button component={Link} to="/contact" size="large" variant="contained">Contact me</Button>
        </Container>
      </Box>
    </>
  );
}
