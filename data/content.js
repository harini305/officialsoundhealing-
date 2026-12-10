// All copy is taken from soundhealingbali.com (see docs/source-audit/03-content-inventory.md).
// Shortened only at sentence boundaries; nothing invented.

export const contact = {
  whatsapp: '18184250051',
  whatsappLabel: '+1 818 425 0051',
  email: 'soundhealingbali@gmail.com',
  base: 'Ubud, Bali',
  venues: 'Sessions at the Yoga Barn and Agung Garden House, Ubud',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/soundhealingbali/', icon: 'instagram' },
    { label: 'Facebook', href: 'https://www.facebook.com/soundhealing1', icon: 'facebook' },
    { label: 'YouTube', href: 'https://www.youtube.com/@SoundHealingBali', icon: 'youtube' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shervin-boloorian/', icon: 'linkedin' },
  ],
};

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Method', href: '#method' },
  { label: 'Training', href: '#training' },
  { label: 'Sessions', href: '#sessions' },
  { label: 'Voices', href: '#voices' },
  { label: 'Contact', href: '#contact' },
];

export const hero = {
  title: 'Sound Healing Bali',
  line: 'Bali’s Most Renowned Sound Healing Facilitator Training, with a Global Reach, Private Sessions and Live Music Events Upon Request',
  slides: [
    { src: '/img/hero-candles.webp', w: 1920, h: 1282, alt: 'A candle-lit sound circle with drums and singing bowls in a wooden pavilion', pos: '50% 50%', origin: ['50%', '80%'] },
    { src: '/img/hero-pavilion.webp', w: 1645, h: 1023, alt: 'Shervin Boloorian teaching with crystal bowls in a wooden pavilion', pos: '60% 40%', origin: ['72%', '88%'] },
    { src: '/img/hero-flute.webp', w: 1920, h: 1275, alt: 'Shervin Boloorian playing a bamboo flute among gongs and crystal bowls', pos: '55% 30%', origin: ['64%', '84%'] },
    { src: '/img/hero-outdoor.webp', w: 1920, h: 904, alt: 'An outdoor group sound journey at dusk led by Shervin', pos: '100% 50%', origin: ['70%', '70%'] },
  ],
};

export const about = {
  title: 'Founded by Shervin Boloorian',
  paras: [
    'Shervin Boloorian launched Sound Healing Bali in 2012 at the Yoga Barn, and it has grown into the longest-serving sound healing program on the island. He is a graduate of Fabien Maman’s Tama-Do “Way of the Soul” Academy and author of the book “The Three Zones of Sound” (2022).',
    'He was named one of Bali’s top 5 Healers (Honeycombers Intl, 2018), presented at Google Corporate Offices in Singapore and MTV’s Ex-On the Beach, and won three Global Peace Song Awards (2020) for the album “I Hear You, Mother Earth”. With over 17 years experience and tours in 16 countries, he also co-founded the Bali Sound Healers Collective.',
  ],
  giving: 'In 2023 and 2024, we raised $1,450 USD for Doctors Without Borders humanitarian relief work in Gaza.',
  photos: [
    { src: '/img/shervin-flute.webp', w: 1400, h: 930, alt: 'Shervin Boloorian playing a bamboo flute', shape: 'circle' },
    { src: '/img/train-video.webp', w: 1200, h: 1600, alt: 'Shervin leading a training circle around a flower mandala', shape: 'arch' },
    { src: '/img/presenting.webp', w: 1200, h: 788, alt: 'Shervin singing with musicians at a live sound event', shape: 'rect' },
  ],
  press: [
    { src: '/img/press-google.webp', alt: 'Google Talks', fit: 'cover', bg: '#000' },
    { src: '/img/press-gpsa.webp', alt: 'Global Peace Song Awards', fit: 'contain', bg: '#fff' },
    { src: '/img/press-shift.webp', alt: 'The Shift Network', fit: 'cover', bg: '#000' },
    { src: '/img/press-balispirit.webp', alt: 'Bali Spirit Festival', fit: 'cover', bg: '#000' },
    { src: '/img/press-yogabarn.webp', alt: 'The Yoga Barn', fit: 'contain', bg: '#fff' },
    { src: '/img/press-rri.webp', alt: 'RRI Pro 2', fit: 'contain', bg: '#000' },
  ],
};

export const method = {
  title: 'The Three Zones of Sound®',
  text: 'A clear, repeatable framework — Shamanic, Heart, Celestial (Low, Mid, and High Frequencies) — that lets you track what’s actually happening in the room and make choices you can explain in plain language: what you’re doing, why, and when it’s time to soften, pause, or shift.',
  lineage: 'Grounded in Fabien Maman’s Tama-Do Academy of Sound, Color and Movement, whose sound and acupuncture courses are certified by USA’s NCCAOM and NCBTMB.',
  zones: [
    {
      key: 'shamanic', name: 'Shamanic', band: 'Low frequencies',
      line: 'Native Shamanic Sound Journey: Gong, Didgeridoo and Sacred Instruments.',
      img: { src: '/img/zone-shamanic.webp', w: 760, h: 632, alt: 'Large gongs hanging in a sound healing pavilion' },
      wave: { f: 2.2, a: 0.82 },
    },
    {
      key: 'heart', name: 'Heart', band: 'Mid frequencies',
      line: 'Open and soften the heart through his signature vocal and guitar/strings combinations.',
      img: { src: '/img/zone-heart.webp', w: 1067, h: 1600, alt: 'Shervin singing with his guitar during a sound journey' },
      wave: { f: 5.5, a: 0.6 },
    },
    {
      key: 'celestial', name: 'Celestial', band: 'High frequencies',
      line: 'Celestial Sound Journey with Crystal and Himalayan Bowls.',
      img: { src: '/img/zone-celestial.webp', w: 1600, h: 911, alt: 'Shervin playing crystal singing bowls' },
      wave: { f: 13, a: 0.4 },
    },
  ],
};

export const training = {
  title: 'Become a Certified Sound Healer',
  intro: 'A 200 hour professional training in Ubud with Bali’s most experienced practitioner and trainer, Shervin Boloorian, and our faculty of experts. No music background or experience necessary.',
  video: { id: 'iBy7DPt4G1E', poster: '/img/shervin-guitar.webp', label: 'Watch the training' },
  programs: [
    {
      key: 'mod1', label: 'Module 1 in Bali', dates: 'Feb 3–8, 2027',
      img: { src: '/img/train-mod1.webp', w: 1080, h: 1350, alt: 'Shervin singing with guitar for students lying in a sound journey', pos: '50% 40%' },
      title: 'Intro to Sacred Sound And Voice and the Multi-instrumental Sound Journey',
      facts: [
        'Non-residential training in Ubud; all instruments and course pamphlet provided',
        'Lunch on first two days and final group dinner included',
        'Guide a full sound journey with confidence, start to finish',
        'Use the therapeutic voice in three distinct ways within a session',
      ],
      price: 'Contact for price. A non-refundable deposit reserves your space.',
      cta: 'Apply for Module 1', topic: 'Module 1 in Bali',
    },
    {
      key: 'mod2', label: 'Module 2 in Bali', dates: 'Feb 13–22, 2027',
      img: { src: '/img/train-mod2.webp', w: 1600, h: 1032, alt: 'A graduating training group with their teachers in a Balinese pavilion', pos: '50% 45%' },
      title: 'Multi-Instrumental Sacred Sound Journey Advanced',
      facts: [
        '10 days, outing to sacred waterfalls and guest presenters',
        'Lunch for 4 days and a group dinner included',
        'Certification: Modules 1 and 2, 35 hours of practical sessions, 10 hours of reviews and a written test',
      ],
      price: 'Contact for price. Module 1 is the prerequisite.',
      cta: 'Apply for Module 2', topic: 'Module 2 in Bali',
    },
    {
      key: 'online', label: 'Module 1 Online', dates: 'Next intake on request',
      img: { src: '/img/train-online.webp', w: 1520, h: 545, alt: 'Shervin teaching a lesson of the Three Zones of Sound online course', pos: '34% 50%' },
      title: 'The Three Zones of Sound — Module 1 Online Course',
      facts: [
        '7–8 weeks, lessons released step by step on ProProfs',
        'A live Zoom call after each section, with Q&A and instrument demo',
        'End-of-course practice video, reviewed by Shervin',
        'Cohort capped at 15 students',
      ],
      price: 'IDR 8,2 Million',
      cta: 'Enquire about Online', topic: 'Online course',
    },
  ],
  day: [
    ['9:30–10:30 a.m.', 'Morning voice and movement practice'],
    ['10:30 a.m.–1 p.m.', 'Morning learning workshops and interactive practice'],
    ['1–2:15 p.m.', 'Lunch break'],
    ['2:15–5 p.m.', 'Afternoon learning and practice among students'],
    ['5–6 p.m.', 'Closing comments or additional practice'],
  ],
  teachers: [
    ['Indra Udayana', 'Bali’s international award winning teacher and priest, founder of Astram Gandhi Puri.'],
    ['Gede Artha (Partha)', 'Balinese meditation, dance, chanting and yoga instructor, part of Sound Healing Bali since 2012.'],
    ['Ryo', 'Percussion and frame drum workshop, plus didgeridoo and flute.'],
    ['Anastasia', 'Classically trained voice and music instructor who leads the voice opening.'],
    ['Dan', 'Trained voice coach and choir leader who makes music theory and vocal mechanics fun.'],
  ],
};

export const sessions = {
  title: 'Private Sessions and Live Sound Journeys',
  tabs: [
    {
      key: 'private', label: 'One-on-one',
      img: { src: '/img/session-private.webp', w: 960, h: 640, alt: 'Shervin giving a private tuning fork session', pos: '45% 50%' },
      text: 'One-on-ones are based on Traditional Chinese Medicine (TCM) diagnosis and the world-respected Tama-Do Academy sound energy training systems. First time sessions are 75 minutes and include an initial consultation; guests typically receive up to two treatments.',
      chips: ['Musical Spine tuning forks', 'Facial mini-forks', 'Shu Point forks', 'Meridian “chasing”', 'Double-fork pain relief', 'Bowls, gongs and chimes', 'Natural Essences', 'Silk color scarves'],
      where: 'At the Yoga Barn and Agung Garden House, Ubud.',
      cta: 'Book a private session', topic: 'Private session',
    },
    {
      key: 'group', label: 'Private groups',
      img: { src: '/img/session-corporate.webp', w: 1600, h: 980, alt: 'A group sound journey for a corporate team at Google offices, Singapore', pos: '40% 50%' },
      text: 'Live multi-instrumental sound baths, singing circles and live music events for your private groups, retreats, trainings, fundraisers and corporate events. Sessions last from 1.5 to 2 hours and are curated to your needs.',
      chips: ['Gongs', 'Bowls', 'Drum', 'Didgeridoo', 'Flutes', 'Strings', 'Voice', 'Chimes and bells'],
      where: 'Visits to private residences and hotels can be arranged.',
      cta: 'Plan a group event', topic: 'Group event',
    },
    {
      key: 'medicine', label: 'Sound Medicine',
      img: { src: '/img/session-medicine.webp', w: 1318, h: 988, alt: 'A Sound Medicine evening with instruments laid out for guests', pos: '50% 60%' },
      text: 'Sound Medicine of Mother Earth is Bali’s longest running live sound journey event. A relaxing exploration of over 60 natural acoustic instruments, held regularly at the Yoga Barn, Ubud, and available for retreats and private groups.',
      chips: ['Singing bowls', 'Strings', 'Drum', 'Flute', 'Chimes', 'Gongs', 'Zen meditation flute'],
      where: 'Also held in Singapore, Europe, USA, Australia and Kuala Lumpur.',
      cta: 'Ask about Sound Medicine', topic: 'Yoga Barn evening',
    },
  ],
  events: [
    { day: '16', month: 'Dec', date: 'Wed 16 Dec 2026', name: 'Crystal and Metal Bowl Fusion Meditation with Shervin', time: '7:30 PM, Yoga Barn', price: 'Rp300,000' },
    { day: '30', month: 'Dec', date: 'Wed 30 Dec 2026', name: 'Crystal and Metal Bowl Fusion Meditation with Shervin', time: '7:30 PM, Yoga Barn', price: 'Rp300,000' },
  ],
  note: 'These sessions are educational in nature and are not to be considered as a substitute for medical or psychological treatments.',
};

export const voices = {
  title: 'What others say about Sound Healing Bali',
  line: 'Top rated on Google. Thousands of guests and hundreds of students satisfied.',
  quotes: [
    { q: 'I am not a musician and this training was not just a course — it was a deep inner journey. For me, it opened something profound: the courage to be fully present in my heart.', n: 'Latifah Alrakian', r: 'Previous student' },
    { q: 'Shervin has a rare ability to bridge musical intelligence with deep therapeutic presence. He doesn’t just teach sound healing as a method, he guides you into understanding sound as a living, conscious force.', n: 'Cindyanti Oh Chia', r: 'Music Educator, Jakarta' },
    { q: 'This sound healing course was truly transformational for me. I completed both modules, and if there were Modules 3 and 4, I would join without hesitation.', n: 'Aliona Gushchina', r: 'California' },
    { q: 'I have never been able to sing or play instruments in front of strangers before. This training changed my life.', n: 'Sahar', r: 'Toronto, Canada' },
    { q: 'It was like the best spiritual healing Ubud has on offer, but in a compact version. He’s probably the most gentle guy I’ve ever met, and patient, too.', n: 'The Balance Channel', r: 'Australia' },
    { q: 'Sound Medicine-Bali is the most authentic experience in Ubud. It’s one activity I tell all my friends to go to, and they all come back thanking me.', n: 'Nancy Chou', r: 'USA' },
    { q: 'I never imagined that the quality of the leadership and the depth and delight of the music would be that PERFECT !!!', n: 'Margot Anand', r: 'Spiritual Teacher and Best Selling Author' },
    { q: 'Shervin Boloorian is doing the good, universalist work that Rumi would approve of. I celebrate his songs, his voice, and his intentions.', n: 'Coleman Barks', r: 'Poet and translator, “the Essential Rumi”' },
  ],
  tiles: [
    { src: '/img/voice-cert.webp', w: 1200, h: 900, alt: 'Graduates celebrating with their certificates' },
    { src: '/img/voice-outdoor.webp', w: 1200, h: 790, alt: 'Shervin teaching an outdoor group' },
    { src: '/img/voice-grads.webp', w: 1000, h: 1326, alt: 'A training group holding their certificates' },
    { src: '/img/train-mod1.webp', w: 1080, h: 1350, alt: 'Shervin singing for students in a sound journey' },
    { src: '/img/session-group.webp', w: 960, h: 720, alt: 'A group lying on mats during a Sound Medicine journey' },
  ],
  video: { id: 'MrHcS2K20BI', poster: '/img/voice-training.webp', label: 'Watch: This Sound Healing Training Changed My Life' },
};

export const topics = ['Module 1 in Bali', 'Module 2 in Bali', 'Online course', 'Private session', 'Group event', 'Yoga Barn evening', 'Other question'];
