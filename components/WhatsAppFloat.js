'use client';
import { useEffect, useState } from 'react';
import { contact } from '@/data/content';
import { Icon } from './Icons';

// Icon-only WhatsApp button: hidden over the hero and at the footer.
export default function WhatsAppFloat() {
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    const hero = document.getElementById('home');
    const footer = document.getElementById('site-footer');
    const state = { hero: !!hero, footer: false };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === hero) state.hero = e.isIntersecting && e.intersectionRatio > 0.35;
        if (e.target === footer) state.footer = e.isIntersecting;
      });
      setHidden(state.hero || state.footer);
    }, { threshold: [0, 0.35] });
    if (hero) io.observe(hero);
    if (footer) io.observe(footer);
    return () => io.disconnect();
  }, []);

  return (
    <a
      className={`wa-float ${hidden ? 'is-hidden' : ''}`}
      href={`https://wa.me/${contact.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Shervin on WhatsApp"
      tabIndex={hidden ? -1 : 0}
    >
      <Icon name="whatsapp" />
    </a>
  );
}
