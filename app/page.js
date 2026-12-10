import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Zones from '@/components/Zones';
import Training from '@/components/Training';
import Sessions from '@/components/Sessions';
import Voices from '@/components/Voices';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import Lightbox from '@/components/Lightbox';
import MotionRoot from '@/components/MotionRoot';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Zones />
        <Training />
        <Sessions />
        <Voices />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <Lightbox />
      <MotionRoot />
    </>
  );
}
