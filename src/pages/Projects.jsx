import ProjectRow from '../components/ProjectRow.jsx';
import { PageHeader, Section } from '../components/Page.jsx';
import { projects } from '../data/projects.js';

export default function Projects() {
  return (
    <>
      <PageHeader
        title="Projects"
        intro="Two projects that cover shipping an application safely and knowing how it behaves once it is running. Each has an interactive walk-through."
      />
      <Section sx={{ pt: { xs: 1, md: 2 }, '& article:first-of-type': { borderTop: 0 } }}>
        {projects.map((p) => <ProjectRow key={p.slug} project={p} />)}
      </Section>
    </>
  );
}
