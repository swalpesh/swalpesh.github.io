import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CareerTimeline from '../components/CareerTimeline.jsx';
import ResumeButton from '../components/ResumeButton.jsx';
import { PageHeader, Section } from '../components/Page.jsx';
import { profile } from '../data/profile.js';

const strengths = [
  {
    title: 'Build the application',
    text: 'I develop web apps and REST APIs with React, Node.js, Express and MySQL. At IPQS that meant a CRM used by 10+ people and live dashboards for 40+ industrial sites.',
  },
  {
    title: 'Automate the delivery',
    text: 'I automate delivery on AWS with Terraform, Docker, Kubernetes (EKS), Jenkins and GitHub Actions, so releases are tested and repeatable.',
  },
  {
    title: 'Keep it running',
    text: 'I support live systems in production, monitor them with Prometheus and Grafana, and fix reliability issues at the root.',
  },
];

const facts = [
  ['Based in', `${profile.location}. ${profile.relocation}.`],
  ['Experience', '3 years, at IPQS Private Limited in Pune, India'],
  ['Degree', 'M.S. in Computer Science, Cleveland State University, Dec 2026'],
  ['Certification', 'AWS Certified Solutions Architect, Associate'],
  ['Looking for', 'Software engineering, DevOps and cloud roles'],
];

export default function About() {
  return (
    <>
      <PageHeader
        title="I work on software from the first commit to production"
        intro="I’m a software engineer who works on both sides: the application people use, and the infrastructure it depends on."
      />

      <Section>
        <Box sx={{ display: 'grid', gap: { xs: 5, md: 8 }, gridTemplateColumns: { xs: '1fr', md: '1.4fr 1fr' } }}>
          <Box sx={{ display: 'grid', gap: 2.5, alignContent: 'start', maxWidth: '40em' }}>
            <Typography variant="h2">How I got here</Typography>
            <Typography>
              I started at IPQS in Pune in November 2021 as a DevOps intern, while finishing my engineering degree. I built the company’s CRM and quotation platform, ran its servers and set up the pipeline that deployed it.
            </Typography>
            <Typography>
              In May 2023 I became a Cloud/DevOps Engineer on an IoT energy monitoring platform for 40+ industrial sites. I worked across the whole system, from the MQTT pipeline and APIs to the dashboards, the AWS infrastructure and the alerts.
            </Typography>
            <Typography>
              I moved to Cleveland State University in January 2025 for a master’s in computer science, which I completed in December 2026. During it I earned my AWS Solutions Architect certification.
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mt: 1 }}>
              <Button component={Link} to="/experience" size="large" variant="contained">View experience</Button>
              <ResumeButton />
            </Box>
          </Box>
          <Box component="dl" sx={{ m: 0, alignSelf: 'start', borderTop: 2, borderColor: 'text.primary' }}>
            {facts.map(([term, value]) => (
              <Box key={term} sx={{ py: 1.75, borderBottom: 1, borderColor: 'divider' }}>
                <Typography component="dt" variant="body2" color="text.secondary">{term}</Typography>
                <Typography component="dd" sx={{ m: 0, fontWeight: 600 }}>{value}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Section>

      <Section title="What I do" sx={{ pt: { xs: 1, md: 2 } }}>
        <Box sx={{ display: 'grid', gap: { xs: 3, md: 5 }, gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' } }}>
          {strengths.map((s) => (
            <Box key={s.title}>
              <Typography variant="h3" sx={{ pb: 1.5, mb: 1.5, borderBottom: 4, borderColor: 'panel.main' }}>{s.title}</Typography>
              <Typography color="text.secondary">{s.text}</Typography>
            </Box>
          ))}
        </Box>
      </Section>

      <Section title="Study and work, 2019 to 2026" sx={{ pt: { xs: 1, md: 2 } }}>
        <CareerTimeline />
      </Section>
    </>
  );
}
