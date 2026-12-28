export {
  CSV_PRODUCTS,
  type Product,
  type ProductBrand,
  type ProductCategory,
  type ProductVariant,
} from './csvCatalog';
import { CSV_PRODUCTS, type Product } from './csvCatalog';

export interface CollectionDef {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  filterType: 'all' | 'category' | 'brand';
  filterValue?: string;
  badge?: string;
  isProductPhoto?: boolean;
}

export const CATALOG_IMAGES = {
  heroCourt: '/src/assets/images/attached_padelx_0.jpg',
  indoorLounge: '/src/assets/images/attached_padelx_1.jpg',
  racketBalls: '/src/assets/images/attached_padelx_2.jpg',
  eatery: '/src/assets/images/club_eatery_lounge_1798379236578.jpg',
  dropshotCourt: '/src/assets/images/dropshot_panoramic_court_1798379237929.jpg',
  clubHero: '/src/assets/images/hero_padel_club_1798379236247.jpg',
  kidsParty: '/src/assets/images/kids_party_event_1798379237998.jpg',
  coaching: '/src/assets/images/padel_coaching_action_1798379236904.jpg',
  proShop: '/src/assets/images/pro_shop_rackets_1798379237519.jpg',
};

export const PRODUCTS: Product[] = CSV_PRODUCTS;

function firstProductImage(predicate: (p: Product) => boolean, fallback: string): string {
  const match = PRODUCTS.find((p) => p.inStock && p.image && predicate(p)) || PRODUCTS.find((p) => p.image && predicate(p));
  return match?.image || fallback;
}

export const COLLECTIONS: CollectionDef[] = [
  {
    slug: 'rackets',
    title: 'Padel Rackets',
    eyebrow: 'Full Range',
    description:
      'High-performance carbon rackets from HEAD, Adidas, Bullpadel, Babolat, and NOX — stocked in-store at Somerset West and shipped nationwide.',
    image: CATALOG_IMAGES.proShop,
    filterType: 'category',
    filterValue: 'rackets',
    badge: 'Popular',
  },
  {
    slug: 'head-rackets',
    title: 'HEAD Rackets',
    eyebrow: '2026 Lineup',
    description:
      'Precision control and explosive power across the Coello, Extreme, Speed, Gravity, and Vibe series.',
    image: firstProductImage((p) => p.brand === 'HEAD' && p.category === 'rackets', CATALOG_IMAGES.proShop),
    filterType: 'brand',
    filterValue: 'HEAD',
    badge: 'Coello 2026',
    isProductPhoto: true,
  },
  {
    slug: 'adidas-rackets',
    title: 'Adidas Rackets',
    eyebrow: 'Pro Series',
    description:
      'Built for aggressive attackers and tactical players with Metalbone, Arrow HIT, and Cross It engineering, including junior models.',
    image: firstProductImage((p) => p.brand === 'Adidas' && p.category === 'rackets', CATALOG_IMAGES.clubHero),
    filterType: 'brand',
    filterValue: 'Adidas',
    badge: 'Pro Series',
    isProductPhoto: true,
  },
  {
    slug: 'bullpadel-rackets',
    title: 'Bullpadel Rackets',
    eyebrow: 'Tour Choice',
    description:
      'Trusted worldwide on the premier tour for Vertex 05, Hack 04, ELITE W 26, and Ionic Control performance.',
    image: firstProductImage((p) => p.brand === 'Bullpadel' && p.category === 'rackets', CATALOG_IMAGES.coaching),
    filterType: 'brand',
    filterValue: 'Bullpadel',
    badge: 'Tour Choice',
    isProductPhoto: true,
  },
  {
    slug: 'babolat-rackets',
    title: 'Babolat Rackets',
    eyebrow: 'Viper & Veron',
    description:
      'Dynamic power, spin, and comfort from the Technical Viper 3.0, Air Veron, Counter Veron, and Juan Lebrón collections.',
    image: firstProductImage((p) => p.brand === 'Babolat' && p.category === 'rackets', CATALOG_IMAGES.racketBalls),
    filterType: 'brand',
    filterValue: 'Babolat',
    badge: '2026',
    isProductPhoto: true,
  },
  {
    slug: 'nox-rackets',
    title: 'NOX Rackets',
    eyebrow: 'Signature',
    description:
      'Agustín Tapia AT10 Genius series blending carbon responsiveness, sweet-spot precision, and all-court feel.',
    image: firstProductImage((p) => p.brand === 'NOX' && p.category === 'rackets', CATALOG_IMAGES.dropshotCourt),
    filterType: 'brand',
    filterValue: 'NOX',
    badge: 'Signature',
    isProductPhoto: true,
  },
  {
    slug: 'bags',
    title: 'Bags & Backpacks',
    eyebrow: 'Travel & Match',
    description:
      'Thermal-lined racket bags, tour duffles, and court backpacks from HEAD, Bullpadel, Babolat, and NOX.',
    image: firstProductImage((p) => p.category === 'bags', CATALOG_IMAGES.indoorLounge),
    filterType: 'category',
    filterValue: 'bags',
    isProductPhoto: true,
  },
  {
    slug: 'accessories',
    title: 'Accessories & Grips',
    eyebrow: 'Essentials',
    description:
      'Outer Armour grips and frame protectors, 4on TotalGrip Spray, Bullpadel Pascal Box pressuriser, overgrips, and wristbands.',
    image: firstProductImage((p) => p.category === 'accessories', CATALOG_IMAGES.racketBalls),
    filterType: 'category',
    filterValue: 'accessories',
    badge: 'In Store',
    isProductPhoto: true,
  },
];

export const SITE_PAGES = {
  collections: '/collections',
  rackets: '/collections/rackets',
  coaching: '/pages/coaching',
  corporate: '/pages/corporate-events',
  kidsParties: '/pages/kids-parties',
  courtsForSale: '/pages/padel-courts-for-sale',
  contact: '/pages/contact',
  privacy: '/pages/privacy-policy',
  terms: '/pages/terms-of-service',
};
