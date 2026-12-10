import { contact, nav } from '@/data/content';
import { Icon } from './Icons';

export default function Footer({ home = '' }) {
  return (
    <footer id="site-footer" className="footer">
      <div className="footer-brand">
        <img src="/img/logo-colour-192.png" width="56" height="56" alt="Sound Healing Bali seal" loading="lazy" />
        <span>© 2026 Sound Healing Bali, Ubud</span>
      </div>
      <nav className="footer-nav" aria-label="Footer">
        {nav.map((n) => <a key={n.href} href={`${home}${n.href}`}>{n.label}</a>)}
        <a href="/privacy">Privacy</a>
      </nav>
      <div className="socials">
        {contact.socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}><Icon name={s.icon} /></a>
        ))}
      </div>
    </footer>
  );
}
