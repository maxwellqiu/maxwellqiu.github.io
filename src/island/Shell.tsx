// Page frame shared by every page: island cursor, top band (nav + page hero +
// ocean wave), main content, footer. The library stylesheet is imported here,
// once, because every page goes through Shell.
import type { ReactNode } from 'react';
import 'animal-island-ui/style';
import { Background, Cursor, Divider, Footer } from 'animal-island-ui';
import { person } from '../data/site';
import { useReducedMotion } from './motion';
import './island.css';

const nav = [
  { key: 'home', label: 'Home', href: '/' },
  { key: 'projects', label: 'Projects', href: '/projects' },
] as const;

interface ShellProps {
  current: (typeof nav)[number]['key'];
  hero: ReactNode;
  scene?: ReactNode; // decorative layer behind the band, home page only
  children: ReactNode;
}

export default function Shell({ current, hero, scene, children }: ShellProps) {
  const reduce = useReducedMotion();
  return (
    <Cursor>
      <div className="isl-page">
        <Background type="default" className="isl-band">
          {scene}
          <header className="isl-top">
            <a className="isl-home" href="/">
              {person.name}
            </a>
            <nav aria-label="Main">
              {nav.map((item) => (
                <a
                  key={item.key}
                  className={item.key === current ? 'isl-pill isl-pill--on' : 'isl-pill'}
                  href={item.href}
                  aria-current={item.key === current ? 'page' : undefined}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </header>
          <div className="isl-main isl-main--hero">{hero}</div>
          <Divider type="ocean-wave" animated={!reduce} />
        </Background>
        <main className="isl-main">{children}</main>
        <Footer text={person.name} />
      </div>
    </Cursor>
  );
}
