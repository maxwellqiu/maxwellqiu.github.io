// Cards shared by the home and projects pages.
import { Card, Tag } from 'animal-island-ui';
import type { TagColor } from 'animal-island-ui';
import type { Paper, Project } from '../data/site';

const statusColor: Record<Paper['status'], TagColor> = {
  published: 'app-green',
  'under review': 'app-yellow',
  submitted: 'app-blue',
  'working paper': 'brown',
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card hoverable className="isl-card">
      <span className="isl-source">{project.source}</span>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <div className="isl-tags">
        {project.tags.map((t) => (
          <Tag key={t} size="small">
            {t}
          </Tag>
        ))}
      </div>
      {project.links?.map((l) => (
        <a key={l.href} className="isl-text-link" href={l.href}>
          {l.label}
        </a>
      ))}
    </Card>
  );
}

export function PaperCard({ paper, detailed = false }: { paper: Paper; detailed?: boolean }) {
  return (
    <Card type="dashed" className="isl-paper">
      <Tag color={statusColor[paper.status]} variant="solid" size="small">
        {paper.status}
      </Tag>
      <h3>{paper.title}</h3>
      <p className="isl-venue">{paper.venue}</p>
      {detailed && <p className="isl-note">{paper.note}</p>}
      {paper.links.length > 0 && (
        <div className="isl-paper-links">
          {paper.links.map((l) => (
            <a key={l.href} className="isl-text-link" href={l.href}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </Card>
  );
}
