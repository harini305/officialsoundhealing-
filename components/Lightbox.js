'use client';
import { useEffect, useRef, useState } from 'react';

export function openLightbox(detail) {
  window.dispatchEvent(new CustomEvent('shb:lightbox', { detail }));
}

export default function Lightbox() {
  const ref = useRef(null);
  const opener = useRef(null);
  const [item, setItem] = useState(null);

  useEffect(() => {
    const onOpen = (e) => {
      opener.current = document.activeElement;
      setItem(e.detail);
    };
    window.addEventListener('shb:lightbox', onOpen);
    return () => window.removeEventListener('shb:lightbox', onOpen);
  }, []);

  useEffect(() => {
    const d = ref.current;
    if (item && d && !d.open) d.showModal();
  }, [item]);

  const close = () => ref.current?.close();
  const onClose = () => {
    setItem(null);
    opener.current?.focus?.();
  };

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={item?.title || item?.alt || 'Media'}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) close(); }}
    >
      {item && (
        <>
          <button type="button" className="lightbox-close" onClick={close} autoFocus>Close</button>
          <div className="lightbox-media">
            {item.type === 'video' ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${item.id}?autoplay=1&rel=0&modestbranding=1`}
                title={item.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : (
              <img src={item.src} alt={item.alt} />
            )}
          </div>
        </>
      )}
    </dialog>
  );
}
