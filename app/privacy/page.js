import Footer from '@/components/Footer';
import { contact } from '@/data/content';

export const metadata = { title: 'Privacy | Sound Healing Bali' };

export default function Privacy() {
  return (
    <>
      <main className="plain-page">
        <div className="inner">
          <a href="/" className="btn btn-line btn-sm" style={{ alignSelf: 'flex-start' }}>Back to Sound Healing Bali</a>
          <h1>Privacy</h1>
          <p>This site does not store the details you type into the enquiry form. The form only opens WhatsApp or your own email app with your message ready, and you choose whether to send it.</p>
          <p>Videos open from YouTube in privacy-enhanced mode, only after you press play.</p>
          <p>For any privacy question, contact us at <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p>
        </div>
      </main>
      <Footer home="/" />
    </>
  );
}
