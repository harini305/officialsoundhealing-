import localFont from 'next/font/local';
import './globals.css';

const quicksand = localFont({
  src: [
    { path: './fonts/quicksand-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/quicksand-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/quicksand-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: './fonts/quicksand-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-logo',
  display: 'swap',
});

const youngSerif = localFont({
  src: [{ path: './fonts/young-serif-latin-400-normal.woff2', weight: '400', style: 'normal' }],
  variable: '--font-display',
  display: 'swap',
});

export const metadata = {
  title: 'Official Sound Healing Bali | Shervin Boloorian',
  description:
    'Based in Ubud. We provide education, vibrational therapy and sound healing services to support individuals, groups, retreats, holistic sessions.',
};

export const viewport = { themeColor: '#17121F' };

const boot = `try{history.scrollRestoration='manual';if(!location.hash){window.scrollTo(0,0)}}catch(e){}document.documentElement.classList.add('js');setTimeout(function(){document.documentElement.classList.add('reveal-failsafe')},2000);`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${quicksand.variable} ${youngSerif.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <link rel="preload" as="image" href="/img/hero-candles.webp" fetchPriority="high" />
      </head>
      <body>{children}</body>
    </html>
  );
}
