// PROTOTYPE, throw away or promote after the owner compares it with the live
// terminal-style homepage. Same content (src/data/site.ts), animal-island-ui look.
import { useEffect, useState, type ReactNode } from 'react';
import 'animal-island-ui/style';
import {
  Avatar,
  Background,
  Card,
  CodeBlock,
  Cursor,
  Divider,
  Footer,
  Tag,
  Title,
  Typewriter,
} from 'animal-island-ui';
import type { TagColor } from 'animal-island-ui';
import { BriefcaseIcon, CodeIcon, MailIcon, MapPinIcon, StarfishIcon } from 'naive-icons';
import { featured, papers, person } from '../data/site';

const statusColor: Record<string, TagColor> = {
  published: 'app-green',
  'under review': 'app-yellow',
  submitted: 'app-blue',
  'working paper': 'brown',
};

const linkIcon: Record<string, ReactNode> = {
  GitHub: <CodeIcon size={18} color="currentColor" />,
  LinkedIn: <BriefcaseIcon size={18} color="currentColor" />,
  Email: <MailIcon size={18} color="currentColor" />,
};

// The pytest run: lines are revealed one by one, and each "." marks one
// featured card as passed. Reduced motion shows the finished run at once.
const finalLines = [
  '$ pytest featured/',
  `collected ${featured.length} items`,
  `featured/ ${'.'.repeat(featured.length)}`,
  `${featured.length} passed in 0.42s`,
];

function usePytestRun() {
  const [lines, setLines] = useState<string[]>(finalLines);
  const [passed, setPassed] = useState(featured.length);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    setLines(['$ ']);
    setPassed(0);
    (async () => {
      await wait(900);
      const cmd = 'pytest featured/';
      for (let i = 1; i <= cmd.length && !cancelled; i++) {
        setLines([`$ ${cmd.slice(0, i)}`]);
        await wait(50);
      }
      await wait(300);
      if (cancelled) return;
      setLines([finalLines[0], finalLines[1], 'featured/ ']);
      for (let i = 1; i <= featured.length && !cancelled; i++) {
        await wait(450);
        setLines([finalLines[0], finalLines[1], `featured/ ${'.'.repeat(i)}`]);
        setPassed(i);
      }
      await wait(350);
      if (!cancelled) setLines(finalLines);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Always render 4 lines so the block keeps its height while the run plays.
  const padded = [...lines, '', '', '', ''].slice(0, finalLines.length);
  return { code: padded.join('\n'), passed };
}

export default function IslandHome() {
  const { code, passed } = usePytestRun();

  return (
    <Cursor>
      <div className="isl-page">
      <Background type="default" className="isl-band">
        <header className="isl-top">
          <a className="isl-home" href="/">{person.name}</a>
          <nav aria-label="Main">
            <a className="isl-pill isl-pill--on" href="/prototype-island">Home</a>
            <a className="isl-pill" href="/projects">Projects</a>
          </nav>
        </header>

        <div className="isl-main isl-main--hero">
          <Card className="isl-hero">
            <Avatar src="/avatar.jpg" alt={`Cartoon portrait of ${person.name}`} size={168} />
            <div className="isl-hero-text">
              <Title size="large" color="app-teal">{person.name}</Title>
              <p className="isl-headline">
                <Typewriter speed={45}>{person.headline}</Typewriter>
              </p>
              <div className="isl-tags">
                <Tag color="app-teal">test automation</Tag>
                <Tag color="app-blue">LLM evaluation</Tag>
                <Tag color="purple">machine learning</Tag>
                <span className="isl-where"><MapPinIcon size={18} color="currentColor" /> {person.location}</span>
              </div>
              <div className="isl-links">
                {person.links.map((link) => (
                  <a key={link.label} className="isl-pill isl-pill--link" href={link.href}>
                    {linkIcon[link.label]} {link.label}
                  </a>
                ))}
              </div>
            </div>
          </Card>
        </div>
        <Divider type="ocean-wave" />
      </Background>

        <main className="isl-main">

          <section>
            <Title color="app-yellow">Featured</Title>
            <CodeBlock code={code} copyable={false} style={{ marginTop: 20 }} />
            <div className="isl-cards">
              {featured.map((p, i) => (
                <Card key={p.title} hoverable className="isl-card">
                  <div className="isl-card-head">
                    <span className="isl-source">{p.source}</span>
                    <span className={i < passed ? 'isl-pass isl-pass--on' : 'isl-pass'}>
                      <Tag color="app-green" variant="solid" size="small">passed</Tag>
                    </span>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  <div className="isl-tags">
                    {p.tags.map((t) => <Tag key={t} size="small">{t}</Tag>)}
                  </div>
                  {p.links?.map((l) => (
                    <a key={l.href} className="isl-text-link" href={l.href}>{l.label}</a>
                  ))}
                </Card>
              ))}
            </div>
          </section>

          <Divider icon={<StarfishIcon size={22} color="#c9a87a" />} style={{ margin: '48px 0' }} />

          <section>
            <Title color="app-pink">Research</Title>
            <div className="isl-papers">
              {papers.filter((p) => p.status !== 'working paper').map((p) => (
                <Card key={p.title} type="dashed" className="isl-paper">
                  <Tag color={statusColor[p.status]} variant="solid" size="small">{p.status}</Tag>
                  <h3>{p.title}</h3>
                  <p className="isl-venue">{p.venue}</p>
                  <div className="isl-paper-links">
                    {p.links.map((l) => <a key={l.href} className="isl-text-link" href={l.href}>{l.label}</a>)}
                  </div>
                </Card>
              ))}
            </div>
            <p style={{ marginTop: 24 }}>
              <a className="isl-pill isl-pill--link" href="/projects">All projects and research</a>
            </p>
          </section>
        </main>
        <Footer text={person.name} />
      </div>
    </Cursor>
  );
}
