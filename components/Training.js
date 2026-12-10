'use client';
import { useEffect, useRef, useState } from 'react';
import { training } from '@/data/content';
import { Icon } from './Icons';
import { openLightbox } from './Lightbox';

function FlipCard({ p, i }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <article
      className={`flip ${flipped ? 'is-flipped' : ''}`}
      tabIndex={0}
      aria-label={`${p.label}, ${p.dates}. Turn the card for details.`}
      data-reveal={i + 1}
      onClick={(e) => {
        if (e.target.closest('a')) return;
        if (e.nativeEvent.pointerType && e.nativeEvent.pointerType !== 'mouse') setFlipped((f) => !f);
      }}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) { e.preventDefault(); setFlipped((f) => !f); }
        if (e.key === 'Escape') setFlipped(false);
      }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFlipped(false); }}
    >
      <div className="flip-inner">
        <div className="face face-front">
          <img src={p.img.src} width={p.img.w} height={p.img.h} alt={p.img.alt} style={{ objectPosition: p.img.pos }} loading="lazy" />
          <span className="turn-icon" aria-hidden="true"><Icon name="turn" /></span>
          <div className="front-text">
            <h3>{p.label}</h3>
            <span className="dates">{p.dates}</span>
          </div>
        </div>
        <div className="face face-back">
          <h3>{p.title}</h3>
          <ul>
            {p.facts.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <p className="price">{p.price}</p>
          <a className="btn btn-primary btn-sm" href="#contact" data-topic={p.topic}>{p.cta}</a>
        </div>
      </div>
    </article>
  );
}

export default function Training() {
  const [drawer, setDrawer] = useState(null);
  const closeRef = useRef(null);
  const lastBtn = useRef(null);

  useEffect(() => {
    if (!drawer) return;
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') { setDrawer(null); lastBtn.current?.focus(); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawer]);

  const toggle = (key, e) => {
    lastBtn.current = e.currentTarget;
    setDrawer((d) => (d === key ? null : key));
  };
  const close = () => { setDrawer(null); lastBtn.current?.focus(); };

  return (
    <section id="training" className="fit training on-light" aria-labelledby="training-title">
      <div className="train-head">
        <div>
          <h2 id="training-title" data-reveal>{training.title}</h2>
          <p data-reveal="1">{training.intro}</p>
        </div>
        <button
          type="button"
          className="video-tile"
          data-reveal="2"
          onClick={() => openLightbox({ type: 'video', id: training.video.id, title: training.video.label })}
        >
          <img src={training.video.poster} alt="" width="84" height="84" loading="lazy" />
          <span className="play" aria-hidden="true"><span><Icon name="play" /></span></span>
          <b>{training.video.label}</b>
        </button>
      </div>

      <div className="cards fill">
        {training.programs.map((p, i) => <FlipCard key={p.key} p={p} i={i} />)}
      </div>

      <div className="train-bar">
        <button type="button" className="btn btn-line btn-sm" aria-expanded={drawer === 'day'} aria-controls="train-drawer" onClick={(e) => toggle('day', e)}>A day in training</button>
        <button type="button" className="btn btn-line btn-sm" aria-expanded={drawer === 'teachers'} aria-controls="train-drawer" onClick={(e) => toggle('teachers', e)}>Guest teachers</button>
        <p>All instruments provided. Both modules are required for professional status.</p>
      </div>

      <div id="train-drawer" className={`drawer ${drawer ? 'is-open' : ''}`} role="region" aria-label={drawer === 'teachers' ? 'Guest teachers' : 'A day in training'} aria-hidden={!drawer}>
        <div className="drawer-head">
          <h3>{drawer === 'teachers' ? 'Some guest teachers during the program' : 'Sample daily schedule'}</h3>
          <button ref={closeRef} type="button" className="close" onClick={close} tabIndex={drawer ? 0 : -1}>Close</button>
        </div>
        {drawer === 'teachers' ? (
          <dl>
            {training.teachers.map(([n, t]) => (<div key={n} style={{ display: 'contents' }}><dt>{n}</dt><dd>{t}</dd></div>))}
          </dl>
        ) : (
          <>
            <dl>
              {training.day.map(([t, d]) => (<div key={t} style={{ display: 'contents' }}><dt>{t}</dt><dd>{d}</dd></div>))}
            </dl>
            <p className="note">Each day has a theme based on the type of instruments we explore. This schedule is a sample only and is subject to change.</p>
          </>
        )}
      </div>
    </section>
  );
}
