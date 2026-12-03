// PROTOTYPE, throw away or promote after the owner compares it with the live
// terminal-style homepage. Same content (src/data/site.ts), animal-island-ui look.
// The motion is original island-style art (clouds, leaves, a talking avatar);
// nothing is copied from any existing game.
import { useEffect, useState, type KeyboardEvent, type ReactNode } from 'react';
import 'animal-island-ui/style';
import {
  Avatar,
  Background,
  Card,
  Cursor,
  Divider,
  Footer,
  Tag,
  Title,
  Typewriter,
} from 'animal-island-ui';
import type { TagColor } from 'animal-island-ui';
import {
  BriefcaseIcon,
  ChevronDownIcon,
  CodeIcon,
  LeafIcon,
  MailIcon,
  MapPinIcon,
  StarfishIcon,
} from 'naive-icons';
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

// What the avatar says. Lines advance on their own (paused while the pointer or
// keyboard focus is on the bubble); a click or Enter skips to the next line.
const lines = [
  "Hi! I'm Maxwell.",
  person.headline,
  `I'm based in ${person.location}. My projects and research are just below.`,
];

const leaves = [
  { left: '8%', delay: '0s', dur: '15s' },
  { left: '27%', delay: '6s', dur: '18s' },
  { left: '52%', delay: '2.5s', dur: '16s' },
  { left: '71%', delay: '9s', dur: '17s' },
  { left: '90%', delay: '4s', dur: '14s' },
];

function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    setReduce(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);
  return reduce;
}

export default function IslandHome() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState(false);
  const [hop, setHop] = useState(false);
  const [paused, setPaused] = useState(false);

  // Auto-advance: hold each finished line for a moment, then show the next one.
  useEffect(() => {
    if (!typed || paused || reduce) return;
    const t = setTimeout(() => {
      setTyped(false);
      setStep((s) => (s + 1) % lines.length);
    }, 2600);
    return () => clearTimeout(t);
  }, [typed, paused, reduce, step]);

  const next = () => {
    setTyped(false);
    setStep((s) => (s + 1) % lines.length);
  };
  const onBubbleKey = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      next();
    }
  };
  const onCharKey = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      jump();
    }
  };
  const jump = () => {
    if (reduce) return;
    setHop(false);
    requestAnimationFrame(() => setHop(true));
  };

  return (
    <Cursor>
      <div className="isl-page">
        <Background type="default" className="isl-band">
          <div className="isl-scene" aria-hidden="true">
            {['a', 'b', 'c'].map((k) => (
              <span key={k} className={`isl-cloud isl-cloud--${k}`} />
            ))}
            {leaves.map((l) => (
              <span key={l.left} className="isl-leaf" style={{ left: l.left, animationDelay: l.delay, animationDuration: l.dur }}>
                <span className="isl-leaf-sway"><LeafIcon size={24} /></span>
              </span>
            ))}
          </div>

          <header className="isl-top">
            <a className="isl-home" href="/">{person.name}</a>
            <nav aria-label="Main">
              <a className="isl-pill isl-pill--on" href="/prototype-island">Home</a>
              <a className="isl-pill" href="/projects">Projects</a>
            </nav>
          </header>

          <div className="isl-main isl-main--hero">
            <h1 className="isl-sr">{person.name}</h1>
            <div className="isl-stage">
              <span className="isl-char" role="button" tabIndex={0} onClick={jump} onKeyDown={onCharKey} aria-label="Make the avatar jump">
                <span className={hop ? 'isl-char-body isl-char-body--hop' : 'isl-char-body'} onAnimationEnd={() => setHop(false)}>
                  <span className="isl-char-ring">
                    <Avatar src="/avatar.jpg" alt={`Cartoon portrait of ${person.name}`} size={176} />
                  </span>
                </span>
                <span className="isl-char-shadow" />
              </span>

              <div className="isl-talk">
                <div
                  className="isl-bubble"
                  role="button"
                  tabIndex={0}
                  onClick={next}
                  onKeyDown={onBubbleKey}
                  onMouseEnter={() => setPaused(true)}
                  onMouseLeave={() => setPaused(false)}
                  onFocus={() => setPaused(true)}
                  onBlur={() => setPaused(false)}
                  aria-label="Next line"
                >
                  <div className="isl-nametag"><Title size="small" color="app-yellow" variant="ribbon">Maxwell</Title></div>
                  <p className="isl-sr">{lines.join(' ')}</p>
                  <p className="isl-says" aria-hidden="true">
                    <Typewriter key={step} speed={38} autoPlay={!reduce} onDone={() => setTyped(true)}>
                      {lines[step]}
                    </Typewriter>
                  </p>
                  <span className={typed || reduce ? 'isl-next isl-next--on' : 'isl-next'} aria-hidden="true">
                    <ChevronDownIcon size={22} />
                  </span>
                </div>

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
            </div>
          </div>
          <Divider type="ocean-wave" animated={!reduce} />
        </Background>

        <main className="isl-main">
          <section>
            <Title color="app-yellow">Featured</Title>
            <div className="isl-cards">
              {featured.map((p) => (
                <Card key={p.title} hoverable className="isl-card">
                  <span className="isl-source">{p.source}</span>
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

          <Divider icon={<StarfishIcon size={22} />} style={{ margin: '48px 0' }} />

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
