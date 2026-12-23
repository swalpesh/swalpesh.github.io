import { Link, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import GitHubIcon from '@mui/icons-material/GitHub';
import FlowDiagram from '../components/FlowDiagram.jsx';
import PipelineDemo from '../components/PipelineDemo.jsx';
import { Section, useTitle } from '../components/Page.jsx';
import { projects } from '../data/projects.js';
import NotFound from './NotFound.jsx';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  useTitle(project?.shortName);
  if (!project) return <NotFound />;
  const other = projects.find((p) => p.slug !== slug);

  return (
    <>
      <Box sx={{ bgcolor: 'panel.main', color: 'panel.contrastText', pt: { xs: 3, md: 4 }, pb: { xs: 4, md: 6 } }}>
        <Container>
          <Breadcrumbs sx={{ color: 'inherit', mb: { xs: 3, md: 4 } }}>
            <Link to="/projects">Projects</Link>
            <Typography variant="body1" component="span">{project.shortName}</Typography>
          </Breadcrumbs>
          <Typography variant="h1" sx={{ maxWidth: '16em' }}>{project.name}</Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'flex-end', justifyContent: 'space-between', mt: 2.5 }}>
            <Typography variant="subtitle1" sx={{ maxWidth: '35em', flex: '1 1 340px' }}>{project.summary}</Typography>
            <Button size="large" variant="contained" href={project.repo} target="_blank" rel="noreferrer" startIcon={<GitHubIcon />}>Code on GitHub</Button>
          </Box>
          <Box component="section" sx={{ mt: { xs: 4, md: 6 } }}>
            <Typography variant="h2" sx={{ mb: 3, fontSize: '1.5rem' }}>
              {project.visual === 'pipeline' ? 'Follow a change to production' : 'Select a part to see what it does'}
            </Typography>
            {project.visual === 'pipeline'
              ? <PipelineDemo />
              : <FlowDiagram system={project.system} label={`${project.shortName} architecture`} />}
          </Box>
        </Container>
      </Box>

      <Section title="What I built">
        <Box sx={{ borderTop: 2, borderColor: 'text.primary' }}>
          {project.sections.map((s) => (
            <Box key={s.name} sx={{ display: 'grid', gap: { xs: 0.75, md: 4 }, gridTemplateColumns: { xs: '1fr', md: '280px 1fr' }, py: 3, borderBottom: 1, borderColor: 'divider' }}>
              <Typography variant="h3">{s.name}</Typography>
              <Typography sx={{ maxWidth: '44em' }}>{s.text}</Typography>
            </Box>
          ))}
        </Box>
        <Typography variant="h3" component="h2" sx={{ mt: 5, mb: 2 }}>Built with</Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {project.stack.map((t) => <Chip key={t} label={t} variant="outlined" />)}
        </Box>
        <Button component={Link} to={`/projects/${other.slug}`} size="large" variant="outlined" sx={{ mt: 6 }}>
          Next project: {other.shortName}
        </Button>
      </Section>
    </>
  );
}
