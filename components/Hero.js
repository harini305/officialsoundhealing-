'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { hero } from '@/data/content';

gsap.registerPlugin(useGSAP);

const HOLD = 6000;
const SWEEP = 2.2;
const FEATHER = 18;

// Rim sweep: the incoming photo is revealed by a feathered conic mask that
// circles a focal point (a bowl or candle in each photo), like a mallet rimming
// a singing bowl. Start angle turns 90deg and direction alternates each change.
export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const frames = gsap.utils.toArray('.hero-frame', root.current);
      const zooms = frames.map((f) => f.querySelector('.hero-zoom'));
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const maskOK =
        CSS.supports('mask-image', 'conic-gradient(#000, transparent)') ||
        CSS.supports('-webkit-mask-image', 'conic-gradient(#000, transparent)');

      let current = 0;
      let step = 0;
      let busy = false;
      let timer = 0;
      let alive = true;

      frames.forEach((f, i) => gsap.set(f, { opacity: i === 0 ? 1 : 0, zIndex: i === 0 ? 1 : 0 }));

      const kenBurns = (i) => {
        if (reduce) return;
        gsap.killTweensOf(zooms[i]);
        gsap.set(zooms[i], { scale: 1, force3D: true });
        gsap.to(zooms[i], { scale: 1.035, duration: 9, ease: 'sine.inOut', force3D: true });
      };
      kenBurns(0);

      // Later slides load only after the page has finished loading, so they never compete with the first.
      const loadRest = () => frames.forEach((f) => { const im = f.querySelector('img[data-src]'); if (im && !im.getAttribute('src')) im.src = im.dataset.src; });
      if (document.readyState === 'complete') loadRest(); else window.addEventListener('load', loadRest, { once: true });

      if (!reduce) {
        gsap.from('.hero-anim', { y: 22, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12, delay: 0.15 });
      }

      const setMask = (el, value) => {
        el.style.webkitMaskImage = value;
        el.style.maskImage = value;
      };

      const sectorPolygon = (ox, oy, start, a, dir) => {
        const pts = [`${ox} ${oy}`];
        const x0 = parseFloat(ox);
        const y0 = parseFloat(oy);
        const span = Math.max(0, Math.min(360, a));
        for (let d = 0; d <= span; d += 6) {
          const ang = ((start + dir * d - 90) * Math.PI) / 180;
          pts.push(`${(x0 + Math.cos(ang) * 250).toFixed(1)}% ${(y0 + Math.sin(ang) * 250).toFixed(1)}%`);
        }
        return `polygon(${pts.join(',')})`;
      };

      const schedule = () => {
        clearTimeout(timer);
        if (alive) timer = setTimeout(next, HOLD);
      };

      async function next() {
        if (!alive) return;
        if (busy || document.hidden) return schedule();
        busy = true;
        const n = (current + 1) % frames.length;
        const el = frames[n];
        const img = el.querySelector('img');
        if (!img.getAttribute('src') && img.dataset.src) img.src = img.dataset.src;
        try { if (img.decode) await img.decode(); } catch (e) { /* show anyway */ }
        if (!alive) return;

        step += 1;
        const dir = step % 2 ? 1 : -1;
        const start = (step * 90) % 360;
        const [ox, oy] = hero.slides[n].origin;

        const finish = () => {
          gsap.set(frames[current], { opacity: 0, zIndex: 0 });
          gsap.set(el, { zIndex: 1 });
          setMask(el, '');
          el.style.clipPath = '';
          current = n;
          busy = false;
          schedule();
        };

        kenBurns(n);

        if (reduce) {
          gsap.set(el, { zIndex: 2 });
          gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'sine.inOut', onComplete: finish });
          return;
        }

        const state = { a: -FEATHER };
        const apply = () => {
          const a = state.a;
          if (maskOK) {
            const g =
              dir > 0
                ? `conic-gradient(from ${start}deg at ${ox} ${oy}, #000 0deg, #000 ${a}deg, transparent ${a + FEATHER}deg)`
                : `conic-gradient(from ${start}deg at ${ox} ${oy}, transparent 0deg, transparent ${360 - a - FEATHER}deg, #000 ${360 - a}deg)`;
            setMask(el, g);
          } else {
            el.style.clipPath = sectorPolygon(ox, oy, start, a + FEATHER / 2, dir);
          }
        };
        apply();
        gsap.set(el, { zIndex: 2, opacity: 1 });
        gsap.to(state, { a: 360 + FEATHER, duration: SWEEP, ease: 'sine.inOut', onUpdate: apply, onComplete: finish });
      }

      schedule();
      const onVis = () => { if (!document.hidden) schedule(); };
      document.addEventListener('visibilitychange', onVis);

      return () => {
        alive = false;
        clearTimeout(timer);
        document.removeEventListener('visibilitychange', onVis);
        window.removeEventListener('load', loadRest);
      };
    },
    { scope: root }
  );

  return (
    <section id="home" className="hero" ref={root} aria-label="Sound Healing Bali">
      {hero.slides.map((s, i) => (
        <div className="hero-frame" key={s.src} aria-hidden={i !== 0}>
          <div className="hero-zoom">
            <img
              src={i === 0 ? s.src : undefined}
              data-src={i === 0 ? undefined : s.src}
              width={s.w}
              height={s.h}
              alt={i === 0 ? s.alt : ''}
              style={{ objectPosition: s.pos }}
              fetchPriority={i === 0 ? 'high' : 'low'}
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      ))}
      <div className="hero-scrim" />
      <div className="hero-content">
        <h1 className="hero-anim">{hero.title}</h1>
        <p className="hero-line hero-anim">{hero.line}</p>
        <div className="hero-ctas hero-anim">
          <a className="btn btn-primary" href="#training">Upcoming Trainings</a>
          <a className="btn btn-ghost" href="#sessions">Private One-on-Ones or Events</a>
        </div>
      </div>
    </section>
  );
}
