'use client';
import { useState } from 'react';
import { about } from '@/data/content';
import { Icon } from './Icons';

const shapeClass = { circle: 'trio-circle', arch: 'trio-arch', rect: 'trio-rect' };

export default function About() {
  const [front, setFront] = useState(-1);

  return (
    <section id="about" className="fit about on-light" aria-labelledby="about-title">
      <div className="about-grid fill">
        <div className="about-copy">
          <h2 id="about-title" data-reveal>{about.title}</h2>
          {about.paras.map((p, i) => (
            <p key={i} data-reveal={i + 1}>{p}</p>
          ))}
          <p className="giving" data-reveal="3">
            <Icon name="heart" />
            <span>{about.giving}</span>
          </p>
          <ul className="press" aria-label="As seen on" data-reveal="4">
            {about.press.map((l) => (
              <li key={l.src}>
                <img src={l.src} alt={l.alt} title={l.alt} width="80" height="80" loading="lazy" style={{ objectFit: l.fit, background: l.bg, padding: l.fit === 'contain' ? '17%' : 0 }} />
              </li>
            ))}
          </ul>
        </div>
        <div className="trio" data-reveal="2" onMouseLeave={() => setFront(-1)}>
          {about.photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              className={`trio-photo ${shapeClass[p.shape]} ${front === i ? 'is-front' : ''}`}
              aria-pressed={front === i}
              aria-label={`Bring forward: ${p.alt}`}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setFront(i)}
              onFocus={() => setFront(i)}
              onClick={() => setFront(i)}
            >
              <img src={p.src} width={p.w} height={p.h} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
