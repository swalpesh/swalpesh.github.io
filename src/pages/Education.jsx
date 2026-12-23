import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import SchoolIcon from '@mui/icons-material/SchoolOutlined';
import CertIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import CareerTimeline from '../components/CareerTimeline.jsx';
import { PageHeader, Section } from '../components/Page.jsx';
import { certification, degrees } from '../data/education.js';

export default function Education() {
  return (
    <>
      <PageHeader
        title="Education and certification"
        intro="A master’s and a bachelor’s in computing, plus an AWS architecture certification."
      />
      <Section>
        <Box sx={{ borderTop: 2, borderColor: 'text.primary' }}>
          {degrees.map((d) => (
            <Box key={d.title} component="article" sx={{ display: 'grid', gap: { xs: 1.5, md: 4 }, gridTemplateColumns: { xs: '1fr', md: '64px 1.2fr 1fr' }, py: 4, borderBottom: 1, borderColor: 'divider' }}>
              <SchoolIcon sx={{ fontSize: 44, color: 'primary.main' }} />
              <Box>
                <Typography variant="h2">{d.title}</Typography>
                <Typography variant="subtitle1" sx={{ mt: 1, fontWeight: 600 }}>{d.school}</Typography>
                <Typography color="text.secondary">{d.place}</Typography>
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 650 }}>{d.dates}</Typography>
                <Typography color="text.secondary" sx={{ mt: 0.5 }}>{d.note}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
        <Box component="article" sx={{ mt: 6, p: { xs: 3, md: 5 }, borderRadius: 1, bgcolor: 'signal.main', color: 'signal.contrastText', display: 'grid', gap: { xs: 1.5, md: 4 }, gridTemplateColumns: { xs: '1fr', md: '64px 1.2fr 1fr' } }}>
          <CertIcon sx={{ fontSize: 48 }} />
          <Typography variant="h2">{certification.title}</Typography>
          <Box>
            <Typography sx={{ fontWeight: 650 }}>{certification.date}</Typography>
            <Typography sx={{ mt: 0.5 }}>{certification.text}</Typography>
          </Box>
        </Box>
      </Section>
      <Section title="How study and work overlapped" sx={{ pt: { xs: 1, md: 2 } }}>
        <CareerTimeline />
      </Section>
    </>
  );
}
