'use client';
import { useEffect, useRef, useState } from 'react';
import { contact, topics } from '@/data/content';
import { Icon } from './Icons';

export default function Contact() {
  const [topic, setTopic] = useState(topics[0]);
  const [error, setError] = useState('');
  const selectRef = useRef(null);
  const msgRef = useRef(null);
  const formRef = useRef(null);

  // Any link with data-topic (Apply, Book, Reserve…) pre-fills this form.
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest('[data-topic]');
      if (!a) return;
      const t = a.getAttribute('data-topic');
      if (topics.includes(t)) setTopic(t);
      const m = a.getAttribute('data-message');
      if (m && msgRef.current && !msgRef.current.value.trim()) msgRef.current.value = m;
      const s = selectRef.current;
      if (s) {
        s.classList.remove('is-pulse');
        void s.offsetWidth;
        s.classList.add('is-pulse');
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const compose = () => {
    const f = new FormData(formRef.current);
    const name = String(f.get('name') || '').trim();
    const message = String(f.get('message') || '').trim();
    if (!name || !message) {
      setError('Please add your name and a short message.');
      (name ? msgRef.current : formRef.current.querySelector('#f-name'))?.focus();
      return null;
    }
    setError('');
    const lines = [
      `Hello Sound Healing Bali, my name is ${name}.`,
      `Topic: ${f.get('topic')}`,
      f.get('dates') ? `Preferred dates: ${f.get('dates')}` : '',
      f.get('email') ? `Email: ${f.get('email')}` : '',
      '',
      message,
    ].filter((l, i) => l !== '' || i === 4);
    return { subject: `Enquiry: ${f.get('topic')}`, body: lines.join('\n') };
  };

  const sendWhatsApp = () => {
    const c = compose();
    if (!c) return;
    window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(c.body)}`, '_blank', 'noopener');
  };
  const sendEmail = () => {
    const c = compose();
    if (!c) return;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(c.subject)}&body=${encodeURIComponent(c.body)}`;
  };

  return (
    <section id="contact" className="fit fit-last contact on-light" aria-labelledby="contact-title">
      <div className="contact-grid fill">
        <aside className="contact-panel" data-reveal>
          <div className="contact-photo">
            <img src="/img/contact-flute.webp" width="1038" height="722" alt="Shervin Boloorian playing the flute" loading="lazy" />
          </div>
          <div className="contact-info">
            <h2 id="contact-title">Begin your sound journey</h2>
            <ul>
              <li><Icon name="whatsapp" /><a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp {contact.whatsappLabel}</a></li>
              <li><Icon name="mail" /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><Icon name="pin" /><span>{contact.venues}</span></li>
            </ul>
            <div className="socials">
              {contact.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}><Icon name={s.icon} /></a>
              ))}
            </div>
          </div>
        </aside>

        <form ref={formRef} className="form" data-reveal="1" onSubmit={(e) => { e.preventDefault(); sendWhatsApp(); }} noValidate>
          <h3>Send an enquiry</h3>
          <div className="field">
            <label htmlFor="f-name">Name</label>
            <input id="f-name" name="name" autoComplete="name" required />
          </div>
          <div className="field">
            <label htmlFor="f-email">Email</label>
            <input id="f-email" name="email" type="email" autoComplete="email" spellCheck={false} />
          </div>
          <div className="field">
            <label htmlFor="f-topic">Topic</label>
            <select id="f-topic" name="topic" ref={selectRef} value={topic} onChange={(e) => setTopic(e.target.value)}>
              {topics.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="f-dates">Preferred dates</label>
            <input id="f-dates" name="dates" placeholder="e.g. Feb 2027…" autoComplete="off" />
          </div>
          <div className="field field-wide field-grow">
            <label htmlFor="f-msg">Message</label>
            <textarea id="f-msg" name="message" ref={msgRef} required />
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-actions">
            <button type="submit" className="btn btn-ink">Send on WhatsApp</button>
            <button type="button" className="btn btn-line" onClick={sendEmail}>Send by email</button>
            <p>Opens WhatsApp or your email app with the message ready.</p>
          </div>
        </form>
      </div>
    </section>
  );
}
