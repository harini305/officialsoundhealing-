'use client';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { sessions } from '@/data/content';

function Ticket({ ev }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div
      className={`ticket ${flipped ? 'is-flipped' : ''}`}
      onClick={(e) => {
        if (e.target.closest('a')) return;
        if (e.nativeEvent.pointerType && e.nativeEvent.pointerType !== 'mouse') setFlipped((f) => !f);
      }}
    >
      <div className="ticket-main">
        <b>{ev.name}</b>
        <span>{ev.date}, {ev.time}</span>
      </div>
      <div className="stub">
        <div className="stub-inner">
          <div className="stub-face stub-front" aria-hidden="true">
            <b>{ev.day}</b>
            <span>{ev.month}</span>
          </div>
          <div className="stub-face stub-back">
            <b>{ev.price}</b>
            <a href="#contact" data-topic="Yoga Barn evening" data-message={`I would like to join ${ev.name} on ${ev.date}.`} aria-label={`Reserve ${ev.name}, ${ev.date}, ${ev.price}`}>Reserve</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Sessions() {
  const [active, setActive] = useState(0);
  const frame = useRef(null);
  const tabsRef = useRef(null);

  const select = (i) => {
    if (i === active) return;
    const imgs = frame.current.querySelectorAll('img');
    const prev = active;
    setActive(i);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    imgs.forEach((im) => im.classList.remove('is-leaving'));
    imgs[prev].classList.add('is-leaving');
    gsap.fromTo(
      imgs[i],
      { clipPath: 'inset(100% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'power3.out', overwrite: true,
        onComplete: () => { imgs[prev].classList.remove('is-leaving'); gsap.set(imgs[i], { clearProps: 'clipPath' }); },
      }
    );
  };

  const onKey = (e) => {
    const n = sessions.tabs.length;
    let i = null;
    if (e.key === 'ArrowRight') i = (active + 1) % n;
    if (e.key === 'ArrowLeft') i = (active - 1 + n) % n;
    if (i === null) return;
    e.preventDefault();
    select(i);
    tabsRef.current.querySelectorAll('[role="tab"]')[i].focus();
  };

  const t = sessions.tabs[active];

  return (
    <section id="sessions" className="fit sessions" aria-labelledby="sessions-title">
      <div className="sessions-grid fill">
        <div className="bowl-frame" ref={frame} data-reveal>
          {sessions.tabs.map((s, i) => (
            <img key={s.key} src={s.img.src} width={s.img.w} height={s.img.h} alt={active === i ? s.img.alt : ''} style={{ objectPosition: s.img.pos }} className={active === i ? 'is-active' : ''} loading="lazy" />
          ))}
        </div>
        <div className="sessions-copy">
          <h2 id="sessions-title" data-reveal>{sessions.title}</h2>
          <div className="pill-tabs" role="tablist" aria-label="Session types" ref={tabsRef} onKeyDown={onKey} data-reveal="1">
            {sessions.tabs.map((s, i) => (
              <button key={s.key} id={`session-tab-${s.key}`} role="tab" className="pill-tab" aria-selected={active === i} aria-controls="session-panel" tabIndex={active === i ? 0 : -1} onClick={() => select(i)}>
                {s.label}
              </button>
            ))}
          </div>
          <div className="tab-panel" id="session-panel" role="tabpanel" aria-labelledby={`session-tab-${t.key}`} data-reveal="2">
            <p>{t.text}</p>
            <ul className="chips" aria-label="Included">
              {t.chips.map((c) => <li key={c}>{c}</li>)}
            </ul>
            <div className="panel-foot">
              <a className="btn btn-primary btn-sm" href="#contact" data-topic={t.topic}>{t.cta}</a>
              <span>{t.where}</span>
            </div>
          </div>
          <div className="tickets" aria-label="Upcoming public evenings at the Yoga Barn" data-reveal="3">
            {sessions.events.map((ev) => <Ticket key={ev.date} ev={ev} />)}
          </div>
          <p className="note">{sessions.note}</p>
        </div>
      </div>
    </section>
  );
}
