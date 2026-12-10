'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// One reveal system for the page: elements marked data-reveal fade up once.
// CSS hides them only while JS is alive (see globals.css); a 2s failsafe class
// shows everything if this never runs.
export default function MotionRoot() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll('[data-reveal]'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const show = (el) => el.classList.add('is-in');

    els.forEach((el) => {
      const d = el.getAttribute('data-reveal');
      if (d) el.style.transitionDelay = `${Number(d) * 90}ms`;
      if (reduce || el.getBoundingClientRect().top < window.innerHeight * 0.96) show(el);
    });
    root.classList.add('motion-ready');

    const triggers = reduce
      ? []
      : els.map((el) => ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => show(el) }));

    // Anything above the viewport (e.g. after a jump) must never stay hidden.
    const sweep = () => els.forEach((el) => { if (el.getBoundingClientRect().top < window.innerHeight) show(el); });
    window.addEventListener('hashchange', sweep);
    const t = setTimeout(sweep, 1200);

    return () => {
      triggers.forEach((st) => st.kill());
      window.removeEventListener('hashchange', sweep);
      clearTimeout(t);
    };
  }, []);
  return null;
}
