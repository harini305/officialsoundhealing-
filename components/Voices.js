'use client';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { voices } from '@/data/content';
import { Icon } from './Icons';
import { openLightbox } from './Lightbox';

gsap.registerPlugin(useGSAP);

const VISIBLE = 3;

const tile = (t) => (
  <button key={t.src} type="button" className="tile" aria-label={`View photo: ${t.alt}`} onClick={() => openLightbox({ type: 'image', src: t.src, alt: t.alt })}>
    <img src={t.src} width={t.w} height={t.h} alt="" loading="lazy" />
  </button>
);

// Stacked-card shuffle: drag (or press Next) to send the top voice to the back.
export default function Voices() {
  const root = useRef(null);
  const [order, setOrder] = useState(() => voices.quotes.map((_, i) => i));
  const busy = useRef(false);
  const drag = useRef(null);

  const layout = (ord, animate = true) => {
    const cards = root.current.querySelectorAll('.voice-card');
    ord.forEach((qi, pos) => {
      const el = cards[qi];
      const vars = {
        x: 0,
        y: Math.min(pos, VISIBLE - 1) * 11,
        scale: 1 - Math.min(pos, VISIBLE - 1) * 0.045,
        rotation: pos === 0 ? 0 : pos % 2 ? -1.6 : 1.6,
        opacity: pos < VISIBLE ? 1 : 0,
        zIndex: voices.quotes.length - pos,
      };
      if (animate) gsap.to(el, { ...vars, duration: 0.5, ease: 'power3.out', overwrite: true });
      else gsap.set(el, vars);
    });
  };

  useGSAP(() => { layout(order, false); }, { scope: root });

  const advance = (dir = 1, fling = 0) => {
    if (busy.current) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const next = dir > 0 ? [...order.slice(1), order[0]] : [order[order.length - 1], ...order.slice(0, -1)];
    const cards = root.current.querySelectorAll('.voice-card');
    if (reduce) { setOrder(next); layout(next, false); return; }
    busy.current = true;
    if (dir > 0) {
      const top = cards[order[0]];
      const dx = fling || 1;
      gsap.to(top, {
        x: Math.sign(dx) * 260, rotation: Math.sign(dx) * 8, opacity: 0, duration: 0.32, ease: 'power3.out',
        onComplete: () => { setOrder(next); layout(next); gsap.delayedCall(0.3, () => { busy.current = false; }); },
      });
    } else {
      const incoming = cards[next[0]];
      gsap.set(incoming, { x: -260, rotation: -8, opacity: 0, zIndex: voices.quotes.length + 1 });
      setOrder(next);
      layout(next);
      gsap.delayedCall(0.5, () => { busy.current = false; });
    }
  };

  const onDown = (e) => {
    if (busy.current) return;
    drag.current = { x: e.clientX, id: e.pointerId, dx: 0 };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    drag.current.dx = dx;
    gsap.set(e.currentTarget, { x: dx, rotation: dx / 30 });
  };
  const onUp = () => {
    if (!drag.current) return;
    const { dx } = drag.current;
    drag.current = null;
    if (Math.abs(dx) > 80) advance(1, dx);
    else layout(order);
  };

  const topIndex = order[0];

  return (
    <section id="voices" className="fit voices on-light" ref={root} aria-labelledby="voices-title">
      <div className="voices-grid fill">
        <div className="voices-copy">
          <h2 id="voices-title" data-reveal>{voices.title}</h2>
          <p data-reveal="1">{voices.line}</p>
          <div className="stack" aria-roledescription="card stack" aria-label="Testimonials" data-reveal="2">
            {voices.quotes.map((v, i) => (
              <figure
                key={v.n}
                className={`voice-card ${i === topIndex ? 'is-top' : ''}`}
                aria-hidden={i !== topIndex}
                onPointerDown={i === topIndex ? onDown : undefined}
                onPointerMove={i === topIndex ? onMove : undefined}
                onPointerUp={i === topIndex ? onUp : undefined}
                onPointerCancel={i === topIndex ? onUp : undefined}
              >
                <Icon name="quote" />
                <blockquote>{v.q}</blockquote>
                <figcaption><b>{v.n}</b><span>{v.r}</span></figcaption>
              </figure>
            ))}
          </div>
          <div className="stack-controls">
            <button type="button" className="btn btn-line btn-sm" onClick={() => advance(-1)}>Previous</button>
            <button type="button" className="btn btn-ink btn-sm" onClick={() => advance(1)}>Next voice</button>
            <span className="sr-only" aria-live="polite">{`Showing ${voices.quotes[topIndex].n}`}</span>
          </div>
        </div>
        <div className="mosaic" data-reveal="2">
          {voices.tiles.slice(0, 3).map(tile)}
          <button type="button" className="tile tile-video" onClick={() => openLightbox({ type: 'video', id: voices.video.id, title: voices.video.label })}>
            <img src={voices.video.poster} alt="" width="640" height="960" loading="lazy" />
            <span className="tile-label"><span aria-hidden="true"><Icon name="play" /></span>{voices.video.label}</span>
          </button>
          {voices.tiles.slice(3).map(tile)}
        </div>
      </div>
    </section>
  );
}
