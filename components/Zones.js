'use client';
import { useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { method } from '@/data/content';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const W = 1200;
const H = 120;
const N = 240;

// A sound wave whose frequency follows the selected zone: long and low for
// Shamanic, medium for Heart, fast and fine for Celestial.
function wavePath(f, a, ph) {
  let d = '';
  for (let i = 0; i <= N; i += 1) {
    const t = i / N;
    const env = 0.3 + 0.7 * Math.sin(Math.PI * t);
    const y = H / 2 + Math.sin(t * f * 2 * Math.PI + ph) * a * (H / 2 - 6) * env;
    d += `${i ? 'L' : 'M'}${(t * W).toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

export default function Zones() {
  const root = useRef(null);
  const wave = useRef({ f: method.zones[0].wave.f, a: method.zones[0].wave.a, ph: 0 });
  const touched = useRef(false);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const reduceRef = useRef(false);

  const draw = useCallback(() => {
    const el = root.current;
    if (!el) return;
    const { f, a, ph } = wave.current;
    el.querySelector('.wave-main').setAttribute('d', wavePath(f, a, ph));
    el.querySelector('.wave-echo').setAttribute('d', wavePath(f, a * 0.55, ph + 1.4));
  }, []);

  const select = useCallback(
    (i, fromUser = true) => {
      if (fromUser) touched.current = true;
      if (i === activeRef.current) return;
      const prev = activeRef.current;
      activeRef.current = i;
      setActive(i);
      const el = root.current;
      const imgs = el.querySelectorAll('.zone-circle img');
      const z = method.zones[i].wave;
      if (reduceRef.current) {
        wave.current.f = z.f;
        wave.current.a = z.a;
        draw();
        return;
      }
      gsap.to(wave.current, { f: z.f, a: z.a, duration: 0.9, ease: 'power2.inOut', overwrite: true, onUpdate: draw });
      imgs.forEach((im) => im.classList.remove('is-leaving'));
      imgs[prev].classList.add('is-leaving');
      gsap.fromTo(
        imgs[i],
        { clipPath: 'circle(0% at 12% 50%)' },
        {
          clipPath: 'circle(75% at 50% 50%)', duration: 0.85, ease: 'power2.out', overwrite: true,
          onComplete: () => { imgs[prev].classList.remove('is-leaving'); gsap.set(imgs[i], { clearProps: 'clipPath' }); },
        }
      );
    },
    [draw]
  );

  useGSAP(
    () => {
      reduceRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      draw();
      if (reduceRef.current) return;

      const tick = () => { wave.current.ph -= 0.035; draw(); };
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => (self.isActive ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)),
      });

      // Play the three zones once on first view, unless the visitor takes over.
      const timers = [];
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top 55%',
        once: true,
        onEnter: () => {
          [1, 2, 0].forEach((z, k) => timers.push(setTimeout(() => { if (!touched.current) select(z, false); }, 2200 * (k + 1))));
        },
      });
      gsap.from('.wave-main, .wave-echo', { opacity: 0, duration: 1.2, ease: 'sine.out', scrollTrigger: { trigger: root.current, start: 'top 70%' } });

      return () => { gsap.ticker.remove(tick); st.kill(); timers.forEach(clearTimeout); };
    },
    { scope: root }
  );

  const onKey = (e) => {
    const n = method.zones.length;
    let i = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') i = (active + 1) % n;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') i = (active - 1 + n) % n;
    if (e.key === 'Home') i = 0;
    if (e.key === 'End') i = n - 1;
    if (i === null) return;
    e.preventDefault();
    select(i);
    root.current.querySelectorAll('.zone-tab')[i].focus();
  };

  return (
    <section id="method" className="fit zones" ref={root} aria-labelledby="method-title">
      <div className="zones-grid fill">
        <div className="zones-copy">
          <h2 id="method-title" data-reveal>{method.title}</h2>
          <p data-reveal="1">{method.text}</p>
          <p className="lineage" data-reveal="2">{method.lineage}</p>
          <div className="zone-tabs" role="tablist" aria-label="The three zones" aria-orientation="vertical" onKeyDown={onKey} data-reveal="3">
            {method.zones.map((z, i) => (
              <button
                key={z.key}
                id={`zone-tab-${z.key}`}
                role="tab"
                className="zone-tab"
                aria-selected={active === i}
                aria-controls="zone-panel"
                tabIndex={active === i ? 0 : -1}
                onClick={() => select(i)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && select(i)}
              >
                <span className="zone-dot" aria-hidden="true" />
                <span>
                  <span className="zone-name">{z.name}</span>
                  <span className="zone-line"><b>{z.band}.</b> {z.line}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="zones-visual" id="zone-panel" role="tabpanel" aria-labelledby={`zone-tab-${method.zones[active].key}`}>
          <div className="zone-circle">
            {method.zones.map((z, i) => (
              <img key={z.key} src={z.img.src} width={z.img.w} height={z.img.h} alt={active === i ? z.img.alt : ''} className={active === i ? 'is-active' : ''} loading="lazy" />
            ))}
          </div>
        </div>
        <div className="zones-wave" aria-hidden="true">
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
            <defs>
              <linearGradient id="wave-grad" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#e7322b" />
                <stop offset="0.45" stopColor="#f1a83a" />
                <stop offset="1" stopColor="#f9ec22" />
              </linearGradient>
            </defs>
            <path className="wave-echo" fill="none" stroke="url(#wave-grad)" strokeWidth="1.5" opacity="0.35" vectorEffect="non-scaling-stroke" />
            <path className="wave-main" fill="none" stroke="url(#wave-grad)" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
      </div>
    </section>
  );
}
