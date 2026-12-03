// Projects page: everything, including the working paper and the smaller ML projects.
import { Divider, Title } from 'animal-island-ui';
import { FishIcon, StarfishIcon } from 'naive-icons';
import { featured, otherProjects, papers } from '../data/site';
import Shell from './Shell';
import { PaperCard, ProjectCard } from './parts';

const aiWork = featured.filter((p) => p.source === 'professional work');

export default function ProjectsPage() {
  return (
    <Shell
      current="projects"
      hero={
        <div className="isl-page-head">
          <h1 className="isl-sr">Projects</h1>
          <Title size="large" color="app-teal">
            Projects
          </Title>
          <p>AI systems and evaluation work, research papers, and smaller ML projects.</p>
        </div>
      }
    >
      <section>
        <Title color="app-yellow">AI systems and evaluation</Title>
        <p className="isl-intro">
          Work done in a professional role. The code is not public, so these describe what I built and how I checked it.
        </p>
        <div className="isl-cards isl-cards--two">
          {aiWork.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </section>

      <Divider icon={<StarfishIcon size={22} />} style={{ margin: '48px 0' }} />

      <section>
        <Title color="app-pink">Research</Title>
        <div className="isl-papers">
          {papers.map((p) => (
            <PaperCard key={p.title} paper={p} detailed />
          ))}
        </div>
      </section>

      <Divider icon={<FishIcon size={22} />} style={{ margin: '48px 0' }} />

      <section>
        <Title color="app-blue">Other ML projects</Title>
        <div className="isl-cards isl-cards--two">
          {otherProjects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </section>
    </Shell>
  );
}
