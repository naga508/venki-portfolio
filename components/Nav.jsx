'use client';

import { useEffect } from 'react';

const LINKS = [
  ['whoami', 'whoami'],
  ['log', 'log'],
  ['work', 'work'],
  ['projects', 'projects'],
  ['writing', 'writing'],
  ['education', 'edu'],
];

export default function Nav() {
  useEffect(() => {
    const anchors = Array.from(
      document.querySelectorAll('.nav-inner a[href^="#"]')
    );
    const map = {};
    anchors.forEach((a) => {
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (el) map[id] = a;
    });
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            anchors.forEach((a) => {
              a.style.color = '';
            });
            const a = map[e.target.id];
            if (a) a.style.color = 'var(--green)';
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    Object.keys(map).forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <nav>
      <div className="nav-inner">
        <a className="home" href="#top">
          venki.dev
        </a>
        {LINKS.map(([id, label]) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
        <span className="nav-sp" />
        <span className="avail">
          <span className="dot" />
          open to roles
        </span>
      </div>
    </nav>
  );
}
