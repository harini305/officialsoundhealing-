import Footer from '@/components/Footer';

export const metadata = { title: 'Page not found | Sound Healing Bali' };

export default function NotFound() {
  return (
    <>
      <main className="plain-page notfound">
        <div className="inner">
          <img src="/img/logo-colour-192.png" width="120" height="120" alt="Sound Healing Bali seal" />
          <h1>This page has moved</h1>
          <p>Everything about trainings, sessions and events now lives on one page.</p>
          <a href="/" className="btn btn-ink">Go to Sound Healing Bali</a>
        </div>
      </main>
      <Footer home="/" />
    </>
  );
}
