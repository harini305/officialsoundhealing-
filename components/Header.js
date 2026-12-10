'use client';
import { useEffect, useState } from 'react';
import { nav } from '@/data/content';

export default function Header() {
  const [overHero, setOverHero] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const hero = document.getElementById('home');
    const footer = document.getElementById('site-footer');
    let raf = 0;
    const check = () => {
      raf = 0;
      const hh = document.querySelector('.header')?.offsetHeight || 84;
      if (hero) setOverHero(hero.getBoundingClientRect().bottom > hh + 1);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    const io = new IntersectionObserver((entries) => entries.forEach((e) => setHidden(e.isIntersecting)), { threshold: 0 });
    if (footer) io.observe(footer);

    const sections = nav.map((n) => document.querySelector(n.href)).filter(Boolean);
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive('#' + e.target.id); }),
      { rootMargin: '-50% 0px -49% 0px' }
    );
    sections.forEach((s) => spy.observe(s));
    return () => { io.disconnect(); spy.disconnect(); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const cls = ['header', overHero && !open ? 'is-over-hero' : '', hidden && !open ? 'is-hidden' : ''].join(' ');

  return (
    <>
      <header className={cls}>
        <a className="header-logo" href="#home" aria-label="Sound Healing Bali, back to top" onClick={() => setOpen(false)}>
          <img src="/img/logo-white-256.png" width="56" height="56" alt="Sound Healing Bali, Shervin Boloorian" />
        </a>
        <nav className="header-nav" aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className={active === n.href ? 'is-active' : ''}>{n.label}</a>
          ))}
        </nav>
        <a className="btn btn-primary btn-sm header-cta" href="#contact" data-topic="Private session">Book a Session</a>
        <button className="menu-btn" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </header>
      <div id="mobile-menu" className={`mobile-panel ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        {nav.map((n) => (
          <a key={n.href} href={n.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>{n.label}</a>
        ))}
        <a className="btn btn-primary" href="#contact" data-topic="Private session" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>Book a Session</a>
      </div>
    </>
  );
}
