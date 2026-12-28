export interface MarqueeBrand {
  id: string;
  name: string;
  badge: string;
  description: string;
  coverImage: string;
  items: { label: string; value: string; highlight?: boolean }[];
  ctaLabel: string;
  href: string;
  theme: 'light' | 'dark' | 'lime' | 'blue';
  badgeTone: 'sky' | 'lime' | 'slate' | 'ink' | 'amber' | 'glass';
}

export const MEDIA_ASSETS = {
  heroCourtSky: '/src/assets/images/attached_padelx_0.jpg',
  indoorLounge: '/src/assets/images/attached_padelx_1.jpg',
  racketBalls: '/src/assets/images/attached_padelx_2.jpg',
};

export const CLUB_INFO = {
  name: 'PadelX South Africa',
  venueName: 'PadelX Somerset West',
  address: '12 Pacific Close, Somerset Crossing, Somerset West, Cape Town, 7130',
  shortAddress: '12 Pacific Close, Somerset Crossing',
  hours: 'Monday – Sunday: 06:00 – 22:00',
  hoursShort: '06:00–22:00',
  phoneDisplay: '072 188 5925',
  phoneHref: 'tel:+27721885925',
  email: 'info@padelx.co.za',
  website: 'https://padelx.co.za/',
  collectionsUrl: 'https://padelx.co.za/collections/rackets',
  instagramUrl: 'https://www.instagram.com/padelx_southafrica?gwpx=cTIybG5xZW9lbjJj',
  facebookUrl: 'https://www.facebook.com/share/1D6nJqsLYs/',
  rating: '4.6',
  reviewCount: 81,
};

export const MARQUEE_BRANDS: MarqueeBrand[] = [
  {
    id: 'head',
    name: 'HEAD',
    badge: '2026 Line',
    description: 'Reliable performance, precision, and power on every point.',
    coverImage: '/src/assets/images/pro_shop_rackets_1798379237519.jpg',
    items: [
      { label: 'Coello Pro 2026', value: 'R 6,799' },
      { label: 'Extreme One', value: 'R 6,299' },
      { label: 'Extreme Pro 2026', value: 'R 5,299' },
    ],
    ctaLabel: 'Shop HEAD',
    href: 'https://padelx.co.za/collections/head-rackets',
    theme: 'light',
    badgeTone: 'sky',
  },
  {
    id: 'adidas',
    name: 'Adidas',
    badge: 'Pro Series',
    description: 'Built for aggressive attackers and tactical control players.',
    coverImage: '/src/assets/images/hero_padel_club_1798379236247.jpg',
    items: [
      { label: 'Arrow HIT 2026', value: 'R 8,495' },
      { label: 'Metalbone 2026', value: 'R 7,995' },
      { label: 'Metalbone Carbon CTRL', value: 'R 5,995' },
    ],
    ctaLabel: 'Shop Adidas',
    href: 'https://padelx.co.za/collections/adidas-rackets',
    theme: 'dark',
    badgeTone: 'lime',
  },
  {
    id: 'bullpadel',
    name: 'BULLPADEL',
    badge: 'Tour Choice',
    description: 'Trusted worldwide for advanced racket tech and explosive power.',
    coverImage: '/src/assets/images/padel_coaching_action_1798379236904.jpg',
    items: [
      { label: 'Vertex 05 2026', value: 'R 7,495' },
      { label: 'Hack 04 2026', value: 'R 7,295' },
      { label: 'ELITE W 26', value: 'R 6,995' },
    ],
    ctaLabel: 'Shop Bullpadel',
    href: 'https://padelx.co.za/collections/bullpadel-rackets',
    theme: 'light',
    badgeTone: 'slate',
  },
  {
    id: 'babolat',
    name: 'BABOLAT',
    badge: '2026 Range',
    description: 'Explosive power, spin, and Juan Lebrón signature performance.',
    coverImage: '/src/assets/images/attached_padelx_2.jpg',
    items: [
      { label: 'Technical Viper 3.0', value: 'R 7,495' },
      { label: 'Viper Soft Lebrón 3.0', value: 'R 6,995' },
      { label: 'Lebrón Veron 3.0', value: 'R 4,495' },
    ],
    ctaLabel: 'Shop Babolat',
    href: 'https://padelx.co.za/collections/babolat-rackets',
    theme: 'lime',
    badgeTone: 'ink',
  },
  {
    id: 'nox',
    name: 'NOX',
    badge: 'Signature',
    description: 'Agustín Tapia signature precision with responsive carbon feel.',
    coverImage: '/src/assets/images/dropshot_panoramic_court_1798379237929.jpg',
    items: [
      { label: 'AT10 12K Attack 2026', value: 'R 7,495' },
      { label: 'AT10 18K Alum 2026', value: 'R 6,995' },
      { label: 'AT10 Genius Junior', value: 'R 1,995' },
    ],
    ctaLabel: 'Shop NOX',
    href: 'https://padelx.co.za/collections/nox-rackets',
    theme: 'light',
    badgeTone: 'amber',
  },
  {
    id: 'outer-armour',
    name: 'Outer Armour',
    badge: 'Gear',
    description: 'Protective accessories, grips, and essentials built to keep your racket court-ready.',
    coverImage: '/src/assets/images/attached_padelx_1.jpg',
    items: [
      { label: 'Hexon Grip', value: 'R 450' },
      { label: 'Clear Frame Protector', value: 'R 185' },
      { label: 'Single Grips', value: 'R 60' },
    ],
    ctaLabel: 'Explore Accessories',
    href: 'https://padelx.co.za/collections',
    theme: 'blue',
    badgeTone: 'glass',
  },
];

export const SOMERSET_COURTS = [
  { id: 'sw-1', name: 'Indoor Court 1 (Show)', ratePerHour: 480 },
  { id: 'sw-2', name: 'Indoor Court 2', ratePerHour: 440 },
  { id: 'sw-3', name: 'Indoor Court 3', ratePerHour: 440 },
  { id: 'sw-4', name: 'Indoor Court 4', ratePerHour: 440 },
];

export const TIME_SLOTS = [
  '06:00',
  '07:30',
  '09:00',
  '10:30',
  '12:00',
  '13:30',
  '15:00',
  '16:30',
  '18:00',
  '19:30',
  '20:30',
];

export function formatZAR(amount: number): string {
  return `R ${amount.toLocaleString('en-ZA')}`;
}
