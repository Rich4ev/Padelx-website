// Auto-generated from public/assets/aistudio/products_export_1_ac6d8053.csv
// Active/published Shopify products only (60 items). Wholesale cost fields are excluded.

export type ProductBrand =
  | 'HEAD'
  | 'Adidas'
  | 'Bullpadel'
  | 'Babolat'
  | 'NOX'
  | 'Outer Armour'
  | '4on';

export type ProductCategory = 'rackets' | 'bags' | 'accessories';

export interface ProductVariant {
  label: string;
  price: number;
  compareAtPrice?: number;
  inventoryQty: number;
  sku?: string;
  image?: string;
}

export interface Product {
  id: string;
  title: string;
  brand: ProductBrand;
  category: ProductCategory;
  collectionSlug: string;
  price: number;
  compareAtPrice?: number;
  badge?: string;
  level: 'All Levels' | 'Intermediate' | 'Advanced / Pro' | 'Junior';
  shape?: 'Diamond' | 'Teardrop' | 'Round';
  weight?: string;
  description: string;
  specs?: Record<string, string>;
  image: string;
  images: string[];
  optionName?: string;
  variants: ProductVariant[];
  totalStock: number;
  externalUrl: string;
  inStock: boolean;
}

export const CSV_PRODUCTS: Product[] = [
  {
    "id": "head-coello-pro-copy",
    "title": "Head Coello Motion 2026 Padel Racket",
    "brand": "HEAD",
    "category": "rackets",
    "collectionSlug": "head-rackets",
    "price": 6799,
    "level": "Advanced / Pro",
    "shape": "Diamond",
    "weight": "350 - 360 grams",
    "description": "Bring elite maneuverability and explosive power to the court with the HEAD Coello Motion 2026 Padel Racket.",
    "specs": {
      "Level": "Advanced",
      "Shape": "Diamond",
      "Weight": "350 - 360 grams",
      "Balance": "Medium-High",
      "Frame": "Carbon / Graphene",
      "Face": "Carbon Fiber Hybrid",
      "Core": "Power Foam"
    },
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/pala-head-coello-motion-2026-1100x1100-1.jpg?v=1787133642",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/pala-head-coello-motion-2026-1100x1100-1.jpg?v=1787133642",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/pala-head-coello-motion-2026-es-2-1100x1100-1.jpg?v=1787133642",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/pala-head-coello-motion-2026-es-3-1100x1100-1.jpg?v=1787133642",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/pala-head-coello-motion-2026-es-4-1100x1100-1.jpg?v=1787133642"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 6799,
        "inventoryQty": 1
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/head-coello-pro-copy",
    "inStock": true,
    "badge": "2026"
  },
  {
    "id": "head-extreme-one-1",
    "title": "Head Coello Pro Padel Racket",
    "brand": "HEAD",
    "category": "rackets",
    "collectionSlug": "head-rackets",
    "price": 6799,
    "level": "Advanced / Pro",
    "shape": "Diamond",
    "weight": "370 grams (+/- 10g)",
    "description": "Bring explosive power and world-class dominance to the court with the HEAD Coello Pro 2026 Padel Racket.",
    "specs": {
      "Level": "Advanced / Professional",
      "Shape": "Diamond",
      "Weight": "370 grams (+/- 10g)",
      "Balance": "High / Head Heavy",
      "Frame": "Carbon / Graphene",
      "Face": "Carbon Fiber",
      "Core": "Power Foam"
    },
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/kgpSUg2NHnTOYp0aIIkj4NZ5LrH932-metaMS5wbmc.webp?v=1787133640",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/kgpSUg2NHnTOYp0aIIkj4NZ5LrH932-metaMS5wbmc.webp?v=1787133640",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/t1ZpwnVRXCWdEBon1n2pkFzW5wYwpr-metaMi5wbmc.webp?v=1787133640",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/h5G1DpZkg9mj1V4giVYl3XWfB80VZM-metaNC5wbmc.webp?v=1787133640",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/PpWUtPptiDUKv5OuIpQmi76iHV687v-metaMy5wbmc.webp?v=1787133640"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 6799,
        "inventoryQty": 1
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/head-extreme-one-1",
    "inStock": true,
    "badge": "Signature"
  },
  {
    "id": "head-extreme-one-2",
    "title": "Head Extreme One Padel Racket",
    "brand": "HEAD",
    "category": "rackets",
    "collectionSlug": "head-rackets",
    "price": 6299,
    "level": "Advanced / Pro",
    "shape": "Diamond",
    "weight": "350 grams",
    "description": "Bring lightning-fast maneuverability and explosive power to the court with the HEAD Extreme One 2025. As the lightest model in the entire Extreme series, this racket is specifically designed for advanced players who demand a dynamic, highly offensive…",
    "specs": {
      "Level": "Advanced",
      "Shape": "Diamond",
      "Weight": "350 grams",
      "Balance": "High / Head Heavy"
    },
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/head-extreme-one-2026_1440x_c85fe8ea-7952-45eb-8744-1246d132a676.webp?v=1787133643",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/head-extreme-one-2026_1440x_c85fe8ea-7952-45eb-8744-1246d132a676.webp?v=1787133643",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/head-extreme-one-2026_2_1440x_e86b0394-77db-4589-af18-47aa2ecc2334.webp?v=1787133643",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/head-extreme-one-2026_1_1440x_9ca13449-0c67-4f2b-bd0b-e216d1f40b9a.webp?v=1787133643"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 6299,
        "inventoryQty": 1
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/head-extreme-one-2",
    "inStock": true
  },
  {
    "id": "head-extreme-one-padel-racket-copy",
    "title": "Head Extreme Pro · 2026",
    "brand": "HEAD",
    "category": "rackets",
    "collectionSlug": "head-rackets",
    "price": 5299,
    "level": "Advanced / Pro",
    "shape": "Diamond",
    "weight": "370 grams (+/- 10g)",
    "description": "Bring explosive power and uncompromising attacking dominance to the court with the HEAD Extreme Pro 2026 Padel Racket.",
    "specs": {
      "Level": "Advanced / Expert",
      "Shape": "Diamond",
      "Weight": "370 grams (+/- 10g)",
      "Balance": "High / Head Heavy",
      "Frame": "Carbon / Graphene Inside",
      "Face": "UD Carbon HS (Unidirectional Carbon High Stiffness)",
      "Core": "Power Foam"
    },
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/223126-extreme-pro-2026_2_0157-kopie-2.webp?v=1792754110",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/223126-extreme-pro-2026_2_0157-kopie-2.webp?v=1792754110",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/223126-extreme-pro-2026_1-kopie-2.webp?v=1792754111"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 5299,
        "inventoryQty": 1
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/head-extreme-one-padel-racket-copy",
    "inStock": true,
    "badge": "2026"
  },
  {
    "id": "head-speed-motion-2025",
    "title": "Head Speed Motion · 2025",
    "brand": "HEAD",
    "category": "rackets",
    "collectionSlug": "head-rackets",
    "price": 4899,
    "level": "Advanced / Pro",
    "shape": "Teardrop",
    "weight": "355 grams",
    "description": "Bring championship-level versatility and elite maneuverability to the court with the HEAD Speed Motion Padel Racket.",
    "specs": {
      "Level": "Advanced",
      "Shape": "Teardrop",
      "Weight": "355 grams",
      "Balance": "Medium",
      "Frame": "Carbon Fiber (with Graphene Inside)",
      "Face": "Graphene (Smooth Surface)",
      "Core": "Power Foam"
    },
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/IRT.webp?v=1787134195",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/IRT.webp?v=1787134195",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/15_654d1ad5-17e2-42cc-a84e-dbea46ebdc69.webp?v=1787134195",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/16_f7dd2fa4-829e-4cf0-845b-fbe43a5a2d24.webp?v=1787134195"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 4899,
        "inventoryQty": 1
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/head-speed-motion-2025",
    "inStock": true
  },
  {
    "id": "head-extreme-motion-2025",
    "title": "HEAD Extreme Motion · 2025",
    "brand": "HEAD",
    "category": "rackets",
    "collectionSlug": "head-rackets",
    "price": 4695,
    "level": "Advanced / Pro",
    "shape": "Diamond",
    "weight": "360 grams",
    "description": "Bring maximum power and vibrant style to the court with the HEAD Extreme Motion Padel Racket. As the lighter, highly maneuverable alternative to the Extreme Pro within the latest Extreme series, this racket is engineered specifically for advanced players…",
    "specs": {
      "Level": "Advanced",
      "Shape": "Diamond",
      "Weight": "360 grams",
      "Balance": "High / Head Heavy",
      "Frame": "Graphene",
      "Face": "Hybrid Woven",
      "Core": "Power Foam"
    },
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/head-extreme-motion-2026-padel-racket.webp?v=1792753892",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/head-extreme-motion-2026-padel-racket.webp?v=1792753892",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/head-extreme-motion-2026-padel-racket-1.webp?v=1792753892"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 4695,
        "inventoryQty": 1,
        "sku": "223135"
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/head-extreme-motion-2025",
    "inStock": true
  },
  {
    "id": "gravity-team-light-2024",
    "title": "HEAD Gravity Team Light",
    "brand": "HEAD",
    "category": "rackets",
    "collectionSlug": "head-rackets",
    "price": 3599,
    "level": "Intermediate",
    "shape": "Round",
    "weight": "345 g",
    "description": "The Head Gravity Team Light is designed for those who want a lighter racket thats easy to handle without compromising on performance. Weighing only 345 grams, this racket is easy to manoeuvre during fast rallies.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/18_63356e17-1092-4a61-9bec-d4fe93c648bf.jpg?v=1787133634",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/18_63356e17-1092-4a61-9bec-d4fe93c648bf.jpg?v=1787133634",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/19_73793f1f-bef8-47c1-9c38-341706817471.jpg?v=1787133634",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/20_c3ecb557-4d8a-4895-8e31-655a04bda96f.jpg?v=1787133634",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/21_cd3feb41-9eb9-4341-b433-b06a064c3d48.jpg?v=1787133634"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 3599,
        "inventoryQty": 1,
        "sku": "224064"
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/gravity-team-light-2024",
    "inStock": true
  },
  {
    "id": "head-vibe-2026",
    "title": "Head Vibe 2026",
    "brand": "HEAD",
    "category": "rackets",
    "collectionSlug": "head-rackets",
    "price": 2699,
    "level": "Intermediate",
    "shape": "Teardrop",
    "weight": "350 g",
    "description": "EASY POWER FOR CASUAL & CLUB PLAYERS: Designed for recreational padel players looking to improve performance with effortless power and a forgiving feel.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/head-vibe-blue-yellow-2026.jpg?v=1787134914",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/head-vibe-blue-yellow-2026.jpg?v=1787134914",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/310UEUo-S1L._SL500.jpg?v=1787134914"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 2699,
        "inventoryQty": 2
      }
    ],
    "totalStock": 2,
    "externalUrl": "https://padelx.co.za/products/head-vibe-2026",
    "inStock": true,
    "badge": "2026"
  },
  {
    "id": "adidas-arrow-hit-padel-racket-2026",
    "title": "Adidas Arrow HIT Padel Racket · 2026",
    "brand": "Adidas",
    "category": "rackets",
    "collectionSlug": "adidas-rackets",
    "price": 8495,
    "level": "Advanced / Pro",
    "shape": "Diamond",
    "description": "T he latest addition to the Adidas family is the all new Arrow HIT Attack 2026, the ultimate power weapon for aggressive attacking play.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/1_97722ac0-3600-4c1d-b300-56d678aa33aa.png?v=1787053463",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/1_97722ac0-3600-4c1d-b300-56d678aa33aa.png?v=1787053463",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/2_d14cff4d-4bb0-43db-8b2d-d22666a9fd38.png?v=1787053464",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/3_dc6716b6-c66d-45c3-b109-e03e52742210.png?v=1787053463",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/4_9148bc04-7260-4333-88bf-f3d4dff7c460.png?v=1787053463"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 8495,
        "inventoryQty": 2
      }
    ],
    "totalStock": 2,
    "externalUrl": "https://padelx.co.za/products/adidas-arrow-hit-padel-racket-2026",
    "inStock": true,
    "badge": "2026"
  },
  {
    "id": "adidas-metalbone-padel-racket-2026",
    "title": "Adidas Metalbone Padel Racket · 2026",
    "brand": "Adidas",
    "category": "rackets",
    "collectionSlug": "adidas-rackets",
    "price": 7995,
    "level": "All Levels",
    "description": "The all new Adidas Metalbone 2026 has arrived and it's nothing short of revolutionary. Built for the most demanding players who live and breathe aggressive attacking play, this padel racket combines the latest Carbon Aluminised 16K face with a Soft…",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/1_d7f8952c-1826-4194-86c8-eec0e211e755.png?v=1787050924",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/1_d7f8952c-1826-4194-86c8-eec0e211e755.png?v=1787050924",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/2_410b159f-f3d9-45dd-afa3-e3f6bea6b607.png?v=1787050923",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/3_856adeaa-5553-417b-9f17-dc2d9c25ba71.png?v=1787050924",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/4_56651d56-a122-432c-b163-f5bcf25b0a35.png?v=1787050923",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/5_60770a17-4946-4008-b37a-335bc8c7b37b.png?v=1787050923"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 7995,
        "inventoryQty": 1
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/adidas-metalbone-padel-racket-2026",
    "inStock": true,
    "badge": "2026"
  },
  {
    "id": "adidas-metalbone-ctrl-2026-padel-racket",
    "title": "Adidas Metalbone CTRL 2026 Padel Racket",
    "brand": "Adidas",
    "category": "rackets",
    "collectionSlug": "adidas-rackets",
    "price": 7995,
    "level": "Advanced / Pro",
    "shape": "Round",
    "description": "The adidas Metalbone CTRL 2026 lets you adjust the racket to your style with the Weight & Balance System. Its construction, featuring Octagonal Structure and Low Poly design, delivers precision and power on every shot.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/1_71747fd2-ccd5-43f8-a73f-86d77598354f.png?v=1787048461",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/1_71747fd2-ccd5-43f8-a73f-86d77598354f.png?v=1787048461",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/2_7b39ee8b-1b4e-4371-bbbf-2983fa75f80f.png?v=1787048461",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/3_c20d53ff-8353-4841-8826-258a89ffee65.png?v=1787048461",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/4_21a7e39c-df59-4b1c-a824-ccf5c91881c1.png?v=1787048461",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/5_8b84f1a0-49e2-4183-8731-5aafa3b2f8e9.png?v=1787048461"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 7995,
        "inventoryQty": 1
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/adidas-metalbone-ctrl-2026-padel-racket",
    "inStock": true,
    "badge": "2026"
  },
  {
    "id": "adidas-cross-it-light-2026-padel-racket",
    "title": "Adidas Cross It Light 2026 Padel Racket",
    "brand": "Adidas",
    "category": "rackets",
    "collectionSlug": "adidas-rackets",
    "price": 5999,
    "level": "Advanced / Pro",
    "shape": "Round",
    "weight": "345–360 g",
    "description": "The all-new Adidas Cross IT Light 2026 is here, this lightweight powerhouse is the perfect combination between comfort and controlled attack for advanced women Padel players.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/1_8d7333bf-8c1d-417f-a658-3cafdb07c809.png?v=1787051744",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/1_8d7333bf-8c1d-417f-a658-3cafdb07c809.png?v=1787051744",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/2_41675cc0-2f76-4fca-bae1-4c361dfba852.png?v=1787051744",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/3_20e7bdb6-e438-4736-9266-41d5cefb682e.png?v=1787051744",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/4_232f833a-caa6-40cc-b493-11348a0ba917.png?v=1787051744"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 5999,
        "inventoryQty": 1
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/adidas-cross-it-light-2026-padel-racket",
    "inStock": true,
    "badge": "2026"
  },
  {
    "id": "conqueror-attack-combo-bundle",
    "title": "Adidas Metalbone Carbon CTRL 2026 Padel Racket",
    "brand": "Adidas",
    "category": "rackets",
    "collectionSlug": "adidas-rackets",
    "price": 5995,
    "level": "Advanced / Pro",
    "shape": "Round",
    "description": "Padel racquet with a carbon 6K frame for rigidity and durability. Get ready to give your best on the court with the adidas Metalbone Carbon Ctrl 2026 Padel-Racket.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/1_ee12fe10-6eeb-4d8f-8837-a5098a58fc48.png?v=1787047235",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/1_ee12fe10-6eeb-4d8f-8837-a5098a58fc48.png?v=1787047235",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/2_7a7febac-46ee-4475-86c6-a5441c4b8987.png?v=1787047235",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/3_cc41abcb-cf00-458c-bf7d-dc5ce573c941.png?v=1787047235",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/4_602a1469-5ba5-49a7-9711-90e0dc7366a8.png?v=1787047235",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/5_b72a1f3e-b151-44f4-adb5-85d2ac996226.png?v=1787047235"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 5995,
        "inventoryQty": 1,
        "sku": "10628"
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/conqueror-attack-combo-bundle",
    "inStock": true,
    "badge": "2026"
  },
  {
    "id": "renegade-attack-combo-bundle",
    "title": "Adidas Metalbone Team Light 2026",
    "brand": "Adidas",
    "category": "rackets",
    "collectionSlug": "adidas-rackets",
    "price": 4495,
    "level": "Intermediate",
    "shape": "Round",
    "description": "Lightweight padel racquet with Extra Power Grip for stronger shots. Introducing the adidas Metalbone Team Light 2026 Padel-Racket, where lightweight comfort meets power.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/1_44c660b3-80cc-4610-85d7-098ce4677242.png?v=1787046554",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/1_44c660b3-80cc-4610-85d7-098ce4677242.png?v=1787046554",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/2_f1845cb0-7707-45b3-b801-915f3ce3c722.png?v=1787046554",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/3_19ee18e0-ea46-45bc-82aa-852a5489350f.png?v=1787046554",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/4_3f01b36f-f8c8-4dfc-b248-37ef4611782b.png?v=1787046555"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 4495,
        "inventoryQty": 2,
        "sku": "10632"
      }
    ],
    "totalStock": 2,
    "externalUrl": "https://padelx.co.za/products/renegade-attack-combo-bundle",
    "inStock": true,
    "badge": "2026"
  },
  {
    "id": "adidas-crossit-team-light-padel-racket-2026",
    "title": "Adidas CrossIt Team Light Padel Racket · 2026",
    "brand": "Adidas",
    "category": "rackets",
    "collectionSlug": "adidas-rackets",
    "price": 3995,
    "level": "Advanced / Pro",
    "shape": "Round",
    "weight": "345–360 g",
    "description": "Made by Adidas for our ladies of Padel, the Cross IT Team Light 2026 is a the lightweight and comfortable padel racket with high levels of manuverability.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/1_b65cb56c-64d2-4162-8201-ab4ba2f6353f.png?v=1787051275",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/1_b65cb56c-64d2-4162-8201-ab4ba2f6353f.png?v=1787051275",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/2_42cee41f-2844-46fd-ad1c-d25d2c95f679.png?v=1787051275",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/3_04602ec5-2ec0-4c09-bc52-25e5e443ec3c.png?v=1787051275",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/4_4107dd83-9b48-4528-9ca9-0d8664039366.png?v=1787051275"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 3995,
        "inventoryQty": 1
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/adidas-crossit-team-light-padel-racket-2026",
    "inStock": true,
    "badge": "2026"
  },
  {
    "id": "adidas-arrow-hit-junior-2026-padel-racket-pink",
    "title": "Adidas Arrow HIT Junior 2026 Padel Racket - Pink",
    "brand": "Adidas",
    "category": "rackets",
    "collectionSlug": "adidas-rackets",
    "price": 1999,
    "level": "Junior",
    "shape": "Round",
    "weight": "315–330 g",
    "description": "Introducing the latest in Junior rackets by Adidas the Arrow HIT Junior 2026 in Pink, Made for our younger generation of female Padel players, this super lightweight Padel Racket designed specifically for her developing game.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/1_dcfe8a45-c555-438f-95df-6f6c77d2a050.png?v=1787052415",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/1_dcfe8a45-c555-438f-95df-6f6c77d2a050.png?v=1787052415",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/2_051184b7-5d25-4443-a8e1-59f4687c8181.png?v=1787052416",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/3_301fa6e4-6559-4341-80cc-9c80ce01f3e7.png?v=1787052415",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/4_f948fce3-8a31-4d2b-8fc7-4c87c99f38af.png?v=1787052416"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 1999,
        "inventoryQty": 1
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/adidas-arrow-hit-junior-2026-padel-racket-pink",
    "inStock": true,
    "badge": "Junior"
  },
  {
    "id": "bullpadel-vertex-05-2026",
    "title": "Bullpadel Vertex 05 · 2026",
    "brand": "Bullpadel",
    "category": "rackets",
    "collectionSlug": "bullpadel-rackets",
    "price": 7495,
    "level": "Advanced / Pro",
    "shape": "Diamond",
    "weight": "365-375 GRAMS",
    "description": "Juan Tello will be using the new Vertex 05 next season. Pure vertigo. We’ve perfected the core of the Vertex to deliver evenmore advanced performance.",
    "specs": {
      "Weight": "365-375 GRAMS",
      "Shape": "DIAMOND",
      "Balance": "HIGH",
      "Face": "ROUGH",
      "Core": "MULTI EVA"
    },
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/vertex05.webp?v=1787916663",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/vertex05.webp?v=1787916663",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/v3.webp?v=1787916663",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/v2.webp?v=1787916663",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/v4.webp?v=1787916663"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 7495,
        "inventoryQty": 2
      }
    ],
    "totalStock": 2,
    "externalUrl": "https://padelx.co.za/products/bullpadel-vertex-05-2026",
    "inStock": true,
    "badge": "2026"
  },
  {
    "id": "bullpadel-hack-04-2026",
    "title": "Bullpadel Hack 04 Padel Racket · 2026",
    "brand": "Bullpadel",
    "category": "rackets",
    "collectionSlug": "bullpadel-rackets",
    "price": 7295,
    "level": "Advanced / Pro",
    "shape": "Diamond",
    "weight": "365-375 GRAMS",
    "description": "The Hack range, with a 10-year history of development, has left an indelible mark on the history of the court. A best-seller and a pioneer of a revolutionary approach, the Hack has always been a standard-bearer of raw power.",
    "specs": {
      "Weight": "365-375 GRAMS",
      "Shape": "DIAMOND",
      "Balance": "HIGH",
      "Face": "3D ROUGH",
      "Core": "MULTI EVA"
    },
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/1_0002954c-d65c-49b1-ac7b-0784a0a4d770.png?v=1787128665",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/1_0002954c-d65c-49b1-ac7b-0784a0a4d770.png?v=1787128665",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/2_12127cc8-bae2-43d8-ab4f-fc9286ee7c22.png?v=1787128665",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/2_9dbc2d98-66bf-4328-9671-00e27f60c16d.png?v=1787128665",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/3_132a897d-e583-425b-b762-8aafd47cc45e.png?v=1787128665"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 7295,
        "inventoryQty": 1,
        "sku": "494392"
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/bullpadel-hack-04-2026",
    "inStock": true,
    "badge": "2026"
  },
  {
    "id": "2026-bullpadel-elite-w-26",
    "title": "2026 Bullpadel ELITE W 26",
    "brand": "Bullpadel",
    "category": "rackets",
    "collectionSlug": "bullpadel-rackets",
    "price": 6995,
    "level": "All Levels",
    "description": "Elite – The Racket of World No.1 Gemma Triay Created for the player who demands everything—style, control, and power—Elite is the ultimate expression of performance with elegance.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/PadelDeals_26-54.webp?v=1787917427",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/PadelDeals_26-54.webp?v=1787917427",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/PadelDeals_26-55.webp?v=1787917427",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/PadelDeals_26-56.webp?v=1787917427"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 6995,
        "inventoryQty": 2
      }
    ],
    "totalStock": 2,
    "externalUrl": "https://padelx.co.za/products/2026-bullpadel-elite-w-26",
    "inStock": true,
    "badge": "2026"
  },
  {
    "id": "bullpadel-vertex-05-woman-2026",
    "title": "Bullpadel Vertex 05 Woman · 2026",
    "brand": "Bullpadel",
    "category": "rackets",
    "collectionSlug": "bullpadel-rackets",
    "price": 6495,
    "level": "Advanced / Pro",
    "shape": "Diamond",
    "weight": "350–360 g",
    "description": "Vertex 05 Woman, light enough to fly on the court and play freely, agile enough to react instantly, and firm enough to withstand every impact, is a complete racket: attack, defense, handling, reactivity... a game without borders.",
    "specs": {
      "Profile": "38 mm",
      "Balance": "≈ 25.4",
      "Shape": "Diamond",
      "Level": "Advanced"
    },
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/vertexW.webp?v=1787917000",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/vertexW.webp?v=1787917000",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/w2_b49c02e8-d9a9-46e1-8ecf-edb997b7b3ea.webp?v=1787917000",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/w3_727a0153-64db-45d3-92de-dac792b3036d.webp?v=1787917000",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/w4_cd8b7ce8-930c-4820-a1c6-e314b92f62ac.webp?v=1787917000"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 6495,
        "inventoryQty": 1
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/bullpadel-vertex-05-woman-2026",
    "inStock": true,
    "badge": "2026"
  },
  {
    "id": "babolat-technical-viper-3-0-padel-racket-2026",
    "title": "Babolat Technical Viper 3.0 Padel Racket · 2026",
    "brand": "Babolat",
    "category": "rackets",
    "collectionSlug": "babolat-rackets",
    "price": 7495,
    "level": "Advanced / Pro",
    "description": "The Babolat Technical Viper 3.0 2026 is built for advanced players who demand elite-level offensive performance.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/y.webp?v=1787125211",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/y.webp?v=1787125211",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/yt.webp?v=1787125211",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/ytt.webp?v=1787125211",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/yttt.webp?v=1787125211",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/ytyt.webp?v=1787125211"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 7495,
        "inventoryQty": 2
      }
    ],
    "totalStock": 2,
    "externalUrl": "https://padelx.co.za/products/babolat-technical-viper-3-0-padel-racket-2026",
    "inStock": true,
    "badge": "2026"
  },
  {
    "id": "babolat-viper-soft-juan-lebron-3-0",
    "title": "Babolat Viper Soft Juan Lebrón 3.0",
    "brand": "Babolat",
    "category": "rackets",
    "collectionSlug": "babolat-rackets",
    "price": 6995,
    "level": "Advanced / Pro",
    "shape": "Diamond",
    "weight": "365 g",
    "description": "The VIPER SOFT Juan Lebrón 3.0 is inspired by the racket used by our best player, the world number 1 in 2019, 2020, 2021, and 2022.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/ViperSoftJuanLebron3.01.1.1.webp?v=1787126108",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/ViperSoftJuanLebron3.01.1.1.webp?v=1787126108",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/ViperSoftJuanLebron3.01.1.2.webp?v=1787126108",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/ViperSoftJuanLebron3.01.1.3.webp?v=1787126108"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 6995,
        "inventoryQty": 1
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/babolat-viper-soft-juan-lebron-3-0",
    "inStock": true,
    "badge": "Signature"
  },
  {
    "id": "babolat-technical-viper-soft-3-0-padel-racket-2026",
    "title": "Babolat Technical Viper Soft 3.0 Padel Racket · 2026",
    "brand": "Babolat",
    "category": "rackets",
    "collectionSlug": "babolat-rackets",
    "price": 6995,
    "level": "Advanced / Pro",
    "shape": "Diamond",
    "description": "The Babolat Technical Viper Soft 3.0 2026 is engineered for players who want explosive power paired with enhanced comfort.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/tr.webp?v=1787125210",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/tr.webp?v=1787125210",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/trr.webp?v=1787125209",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/trrr.webp?v=1787125210",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/trtr.webp?v=1787125210",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/trttrtr.webp?v=1787125210"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 6995,
        "inventoryQty": 2
      }
    ],
    "totalStock": 2,
    "externalUrl": "https://padelx.co.za/products/babolat-technical-viper-soft-3-0-padel-racket-2026",
    "inStock": true,
    "badge": "2026"
  },
  {
    "id": "babolat-technical-veron-2-6-padel-racket-2026",
    "title": "Babolat Technical Veron 3.0 Padel Racket · 2026",
    "brand": "Babolat",
    "category": "rackets",
    "collectionSlug": "babolat-rackets",
    "price": 6495,
    "level": "Intermediate",
    "shape": "Diamond",
    "description": "The Babolat Technical Veron 3.0 2026 is built for players who want to unlock maximum power without compromising on comfort.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/ewww.webp?v=1787125208",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/ewww.webp?v=1787125208",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/ew.webp?v=1787125208",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/ewewew.webp?v=1787125208",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/ewwwe.webp?v=1787125208",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/ewwww.webp?v=1787125208"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 6495,
        "inventoryQty": 2
      }
    ],
    "totalStock": 2,
    "externalUrl": "https://padelx.co.za/products/babolat-technical-veron-2-6-padel-racket-2026",
    "inStock": true,
    "badge": "2026"
  },
  {
    "id": "babolat-air-veron-2-6-padel-racket-2026",
    "title": "Babolat Air Veron 2.6 Padel Racket · 2026",
    "brand": "Babolat",
    "category": "rackets",
    "collectionSlug": "babolat-rackets",
    "price": 6495,
    "level": "Advanced / Pro",
    "shape": "Teardrop",
    "weight": "355 grams (+/- 10g)",
    "description": "Bring elite speed and a sharp aesthetic to the court with the Babolat Air Veron 2.6 Padel Racket. Crafted specifically for dynamic players who thrive on rapid transitions and aerial attacks, this lightweight 2026 model offers a perfect balance of…",
    "specs": {
      "Level": "Intermediate / Advanced",
      "Shape": "Teardrop (Hybrid)",
      "Weight": "355 grams (+/- 10g)",
      "Balance": "Even Balance (265 mm)",
      "Frame": "Carbon",
      "Face": "Carbon Flex (Carbon & Fiberglass)",
      "Core": "Black EVA"
    },
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/babolat-air-veron-2-6-face_1440x_87249581-e55e-4a91-a16b-16ae2a7aa090.webp?v=1787125203",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/babolat-air-veron-2-6-face_1440x_87249581-e55e-4a91-a16b-16ae2a7aa090.webp?v=1787125203",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/babolat-air-veron-2-6-three-quarter_1440x_78a9f91e-d5ea-421a-a4d4-1deccc1fa439.webp?v=1787125203",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/babolat-air-veron-2-6-heart_1440x_f869091d-c50a-454d-8336-6b9a291a65e2.webp?v=1787125203",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/babolat-air-veron-2-6-material_1440x_3f9b15e1-7c20-44e0-902c-8ac7646c1dfd.jpg?v=1787125203",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/babolat-air-veron-2-6-profile_1440x_76322a7a-28cb-4891-9eab-10de1bb461f8.webp?v=1787125203"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 6495,
        "inventoryQty": 1
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/babolat-air-veron-2-6-padel-racket-2026",
    "inStock": true,
    "badge": "2026"
  },
  {
    "id": "babolat-counter-veron-2-6-padel-racket-2026",
    "title": "Babolat Counter Veron 2.6 Padel Racket · 2026",
    "brand": "Babolat",
    "category": "rackets",
    "collectionSlug": "babolat-rackets",
    "price": 4995,
    "level": "Advanced / Pro",
    "shape": "Teardrop",
    "weight": "365 grams (+/- 10g)",
    "description": "Bring elite resilience and a sharp aesthetic to the court with the Babolat Counter Veron 2.6 Padel Racket.",
    "specs": {
      "Level": "Intermediate / Advanced",
      "Shape": "Hybrid / Oversize",
      "Weight": "365 grams (+/- 10g)",
      "Balance": "Medium / Even",
      "Frame": "Carbon",
      "Face": "Carbon Flex (Carbon & Fiberglass)",
      "Core": "Black EVA"
    },
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/fd.webp?v=1787125206",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/fd.webp?v=1787125206",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/fdd.webp?v=1787125206",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/fddd.webp?v=1787125207",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/fdddd.webp?v=1787125206",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/fdddddd.webp?v=1787125206"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 4995,
        "inventoryQty": 2
      }
    ],
    "totalStock": 2,
    "externalUrl": "https://padelx.co.za/products/babolat-counter-veron-2-6-padel-racket-2026",
    "inStock": true,
    "badge": "2026"
  },
  {
    "id": "babolat-lebron-veron-3-0-2026",
    "title": "Babolat LeBron Veron 3.0 Padel Racket · 2026",
    "brand": "Babolat",
    "category": "rackets",
    "collectionSlug": "babolat-rackets",
    "price": 4495,
    "level": "Intermediate",
    "description": "Buy the Babolat LeBron Veron 3.0 2026 padel racket for power and control. Ideal for competitive players. Shop online with fast delivery.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/babolat-veron-juan-lebron-30-2026-a-partir-del-4-de-diciembre.webp?v=1787125201",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/babolat-veron-juan-lebron-30-2026-a-partir-del-4-de-diciembre.webp?v=1787125201",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/X_25604.png?v=1787125201",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/X_35714.png?v=1787125201"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 4495,
        "inventoryQty": 1
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/babolat-lebron-veron-3-0-2026",
    "inStock": true,
    "badge": "2026"
  },
  {
    "id": "nox-12k-attack-at10-genius-by-agustin-tapia-padel-racket-2026",
    "title": "NOX 12K Attack AT10 Genius by Agustin Tapia Padel Racket · 2026",
    "brand": "NOX",
    "category": "rackets",
    "collectionSlug": "nox-rackets",
    "price": 7495,
    "level": "Advanced / Pro",
    "shape": "Diamond",
    "description": "NOX AT10 12K Attack 2026 Racket Overview The NOX AT10 12K Attack 2026 is crafted with Agustin Tapia for advanced padel players who want exceptional power and a firm, responsive feel on every shot.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/2_4bf37db0-35fb-4c63-82e4-dc01ff8ceac2.webp?v=1787124523",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/2_4bf37db0-35fb-4c63-82e4-dc01ff8ceac2.webp?v=1787124523",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/22_42d2a02d-ed7d-4696-b921-27cf74ee2b6c.webp?v=1787124523"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 7495,
        "inventoryQty": 2
      }
    ],
    "totalStock": 2,
    "externalUrl": "https://padelx.co.za/products/nox-12k-attack-at10-genius-by-agustin-tapia-padel-racket-2026",
    "inStock": true,
    "badge": "2026"
  },
  {
    "id": "at10-genius-attack-18k-alum-2026",
    "title": "AT10 Genius Attack 18K Alum 2026",
    "brand": "NOX",
    "category": "rackets",
    "collectionSlug": "nox-rackets",
    "price": 6995,
    "level": "Advanced / Pro",
    "shape": "Diamond",
    "weight": "360 – 375g",
    "description": "The new AT10 Genius Attack 18K Alum 2026 comes revamped for aggressive players looking for maximum power without losing precision. With its diamond format, high balance and longer grip, it is the perfect racket to dominate the offensive game.",
    "specs": {
      "Weight": "360 – 375g",
      "Face": "Carbon Fiber 18K Alum",
      "Shape": "Diamond"
    },
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/1112-1.jpg?v=1787124794",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/1112-1.jpg?v=1787124794",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/at10-luxury-genius-attack-18k-alum-2026-by-agustin-tapia-pat10geniusat1826-8435778902638-7258691.webp?v=1787124794"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 6995,
        "inventoryQty": 2
      }
    ],
    "totalStock": 2,
    "externalUrl": "https://padelx.co.za/products/at10-genius-attack-18k-alum-2026",
    "inStock": true,
    "badge": "2026"
  },
  {
    "id": "nox-at10-genius-12k-2025",
    "title": "Nox AT10 Genius junior",
    "brand": "NOX",
    "category": "rackets",
    "collectionSlug": "nox-rackets",
    "price": 1995,
    "level": "Junior",
    "shape": "Teardrop",
    "description": "Give the next generation of Padel stars the tools to shine with the NOX AT10 Genius Junior—an elite-level junior Padel racket designed for young players who want to play like the pros.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/at10-genius-jr-by-agustin-tapia-pat10jr25-8435778900641-981079.webp?v=1787122959",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/at10-genius-jr-by-agustin-tapia-pat10jr25-8435778900641-981079.webp?v=1787122959",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/at10-genius-jr-by-agustin-tapia-pat10jr25-8435778900641-258864.webp?v=1787122959",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/at10-genius-jr-by-agustin-tapia-pat10jr25-8435778900641-286352.webp?v=1787122959",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/at10-genius-jr-by-agustin-tapia-pat10jr25-8435778900641-508870.webp?v=1787122959"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 1995,
        "inventoryQty": 1
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/nox-at10-genius-12k-2025",
    "inStock": true,
    "badge": "Junior"
  },
  {
    "id": "bullpadel-vertex-05-hybrid-2026",
    "title": "Bullpadel Vertex 05 Hybrid · 2026",
    "brand": "Bullpadel",
    "category": "rackets",
    "collectionSlug": "bullpadel-rackets",
    "price": 7295,
    "level": "Advanced / Pro",
    "shape": "Teardrop",
    "weight": "365 - 375 GRAMS",
    "description": "The new Vertex 05 Hybrid shares with the rest of the Vertex 05 range the new diagonal double-bridge core, now with a more triangular geometry that optimizes the distribution of forces between the blade’s edges.",
    "specs": {
      "Weight": "365 - 375 GRAMS",
      "Shape": "TEARDROP",
      "Balance": "HIGH",
      "Face": "ROUGH",
      "Core": "MULTI EVA"
    },
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/vertexhybrid.webp?v=1787128668",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/vertexhybrid.webp?v=1787128668",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/h2_82e1ad98-f6a6-41da-8ff0-b9ff60971d69.jpg?v=1787128668",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/h3_56011963-7966-488b-a6bd-57c26bf86623.jpg?v=1787128669",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/h4_acd89544-22e5-41a5-a0f1-116ff2a4f457.jpg?v=1787128668"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 7295,
        "inventoryQty": 0,
        "sku": "494397"
      }
    ],
    "totalStock": 0,
    "externalUrl": "https://padelx.co.za/products/bullpadel-vertex-05-hybrid-2026",
    "inStock": false,
    "badge": "Out of Stock"
  },
  {
    "id": "bullpadel-icon-padel-racket-2026-copy",
    "title": "Bullpadel Ionic Control Padel Racket · 2025",
    "brand": "Bullpadel",
    "category": "rackets",
    "collectionSlug": "bullpadel-rackets",
    "price": 4295,
    "level": "Advanced / Pro",
    "shape": "Round",
    "weight": "360 - 370 grams",
    "description": "Bring elite precision and a sharp aesthetic to the court with the Bullpadel Iconic Control Padel Racket.",
    "specs": {
      "Level": "Intermediate / Advanced",
      "Shape": "Round",
      "Weight": "360 - 370 grams",
      "Balance": "Low (Grip Heavy)",
      "Frame": "Carbon Fiber Tube",
      "Core": "Premium EVA"
    },
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/1_f18ce7f2-704b-45c2-be39-43f0c9f7c137.webp?v=1787313952",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/1_f18ce7f2-704b-45c2-be39-43f0c9f7c137.webp?v=1787313952",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/2_7eb20d40-3de4-4624-8693-82cbb063084d.webp?v=1787313952",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/3_ea196d08-dcb6-43f5-9e00-710e4b679f20.webp?v=1787313952",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/4_75cb9354-fcc6-4af1-bcbd-515f8e5c3c03.webp?v=1787313952"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 4295,
        "inventoryQty": 0
      }
    ],
    "totalStock": 0,
    "externalUrl": "https://padelx.co.za/products/bullpadel-icon-padel-racket-2026-copy",
    "inStock": false,
    "badge": "Out of Stock"
  },
  {
    "id": "head-coello-pro-x-padel-bag",
    "title": "HEAD Coello Pro X Duffle Bag",
    "brand": "HEAD",
    "category": "bags",
    "collectionSlug": "bags",
    "price": 4495,
    "level": "All Levels",
    "description": "Bring elite organization and an exclusive aesthetic to the court with the HEAD Coello Pro X Padel Bag.",
    "specs": {
      "Dimensions": "60 cm x 32 cm x 31 cm",
      "Color": "Black with Red Accents"
    },
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/143.jpg?v=1787133636",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/143.jpg?v=1787133636",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/144.jpg?v=1787133636",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/145.jpg?v=1787133636",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/146.jpg?v=1787133636",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/147.jpg?v=1787133636"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 4495,
        "inventoryQty": 1,
        "sku": "261805"
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/head-coello-pro-x-padel-bag",
    "inStock": true,
    "badge": "Signature"
  },
  {
    "id": "head-coello-pro-x-padel-backpack",
    "title": "HEAD Coello Pro X Padel Backpack",
    "brand": "HEAD",
    "category": "bags",
    "collectionSlug": "bags",
    "price": 3399,
    "level": "All Levels",
    "description": "Bring tour-level organization and an exclusive aesthetic to your daily commute with the HEAD Coello Pro X Padel Backpack.",
    "specs": {
      "Capacity": "30 Liters (Holds 1 racket)",
      "Dimensions": "34 cm x 46 cm x 24 cm",
      "Face": "Recycled PET / Polyester",
      "Color": "Black with Red Accents"
    },
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/head_coello_backpack.png?v=1787659408",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/head_coello_backpack.png?v=1787659408",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/OperaSnapshot_2026-07-09_090058_padelzone.co.za.png?v=1787133647"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 3399,
        "inventoryQty": 1
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/head-coello-pro-x-padel-backpack",
    "inStock": true,
    "badge": "Signature"
  },
  {
    "id": "head-coello-tour-padel-bag",
    "title": "HEAD Coello Tour Padel Bag",
    "brand": "HEAD",
    "category": "bags",
    "collectionSlug": "bags",
    "price": 3399,
    "level": "All Levels",
    "description": "Bring maximum capacity and tour-level protection to your loadout with the HEAD Coello Tour Padel Bag L.",
    "specs": {
      "Capacity": "40 Liters (Holds up to 7 rackets)",
      "Color": "Dark Grey with Gold & Red Accents"
    },
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/2_coelloe.png?v=1787659010",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/2_coelloe.png?v=1787659010",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/OperaSnapshot_2026-07-09_085359_www.padelkiwi.com.png?v=1787133646"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 3399,
        "inventoryQty": 1
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/head-coello-tour-padel-bag",
    "inStock": true,
    "badge": "Signature"
  },
  {
    "id": "bullpadel-hack-backpack-2026",
    "title": "Bullpadel Hack Backpack 2026",
    "brand": "Bullpadel",
    "category": "bags",
    "collectionSlug": "bags",
    "price": 2495,
    "level": "All Levels",
    "description": "The Bullpadel Hack Backpack 2026 is a professional-grade technical carrier designed in collaboration with World Padel Tour star Paquito Navarro.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/bullpadel.png?v=1787659552",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/bullpadel.png?v=1787659552",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/cbf98898b7c59741dc36379a054887ee.webp?v=1787130749",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/5ff3f10efb2046b93c278f04745615f1.webp?v=1787130749"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 2495,
        "inventoryQty": 1
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/bullpadel-hack-backpack-2026",
    "inStock": true
  },
  {
    "id": "bullpadel-vertex-backpack-2026",
    "title": "Bullpadel Vertex Backpack · 2026",
    "brand": "Bullpadel",
    "category": "bags",
    "collectionSlug": "bags",
    "price": 2495,
    "level": "All Levels",
    "description": "F eatures a spacious main compartment with an integrated laptop sleeve, allowing you to transport your device safely and securely. A second front compartment provides practical storage for organising smaller personal items and accessories.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/740900220_1_85fcd508-119e-455a-92aa-f853b4477a35.webp?v=1787130156",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/740900220_1_85fcd508-119e-455a-92aa-f853b4477a35.webp?v=1787130156",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/740900220_3_0071571a-6e9f-4578-9fb2-1724fd782aea.webp?v=1787130155",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/backpack.webp?v=1787130155"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 2495,
        "inventoryQty": 1
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/bullpadel-vertex-backpack-2026",
    "inStock": true
  },
  {
    "id": "babolat-rh-pro-juan-lebron-2026",
    "title": "Babolat RH Pro Juan LeBron · 2026",
    "brand": "Babolat",
    "category": "bags",
    "collectionSlug": "bags",
    "price": 3795,
    "level": "All Levels",
    "description": "Babolat RH Pro Juan LeBron 2026 Padel Bag Designed for Professional Padel Performance",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/padde_babolat.png?v=1787125202",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/padde_babolat.png?v=1787125202",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/2_fdf8a915-1fdf-4cbe-b89c-78f96758cfe1.png?v=1787125202",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/3_a03cb2b4-e898-45f4-9c4d-6b3fee105140.png?v=1787125202",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/4_760daa69-5d03-4a75-806d-d3e7d82dbafb.png?v=1787125203",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/5_2bd02f11-76e5-402a-b6ce-edd96614f2ac.png?v=1787125203"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 3795,
        "inventoryQty": 2
      }
    ],
    "totalStock": 2,
    "externalUrl": "https://padelx.co.za/products/babolat-rh-pro-juan-lebron-2026",
    "inStock": true,
    "badge": "Signature"
  },
  {
    "id": "babolat-rh-pro-red-black-1",
    "title": "Babolat RH PRO RED/BLACK",
    "brand": "Babolat",
    "category": "bags",
    "collectionSlug": "bags",
    "price": 3495,
    "level": "All Levels",
    "description": "The RH Pro Padel bag is much more than just an accessory. It is a symbol of performance for expert players who aim for excellence on the court. This bag is made unique by its large size, advanced organization capabilities, and unmatched usability.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/333.webp?v=1787126879",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/333.webp?v=1787126879"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 3495,
        "inventoryQty": 1
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/babolat-rh-pro-red-black-1",
    "inStock": true
  },
  {
    "id": "babolat-rh-pro-red-black",
    "title": "Babolat RH PERF 2nd Gen Racket Bag",
    "brand": "Babolat",
    "category": "bags",
    "collectionSlug": "bags",
    "price": 2995,
    "level": "All Levels",
    "description": "Designed specifically for Padel, the Babolat RH PERF is a 2nd Gen Racket Bag that is spacious and Innovative with clever additions like a carabiner clip allowing you to hang your bag when space is limited.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/1_3fe15219-0991-43c2-b096-f515768729b0.webp?v=1787126450",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/1_3fe15219-0991-43c2-b096-f515768729b0.webp?v=1787126450",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/2_d9037e54-2c5a-427c-b949-eb6b7c50fcf1.webp?v=1787126450",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/3_d8cc99dc-6f43-49c7-b806-42899a5ef215.webp?v=1787126450"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 2995,
        "inventoryQty": 1,
        "sku": "759020-105"
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/babolat-rh-pro-red-black",
    "inStock": true
  },
  {
    "id": "babolat-court-backpack-hero",
    "title": "BABOLAT Court Backpack Hero",
    "brand": "Babolat",
    "category": "bags",
    "collectionSlug": "bags",
    "price": 2495,
    "level": "All Levels",
    "description": "Whether you're hitting a few balls or heading to the gym, the Backpack Court Hero stands as the ultimate everyday companion. This functional, understated tennis bag aids in better organizing your equipment with its spacious and user-friendly design.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/IMG_3022.webp?v=1787127214",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/IMG_3022.webp?v=1787127214",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/IMG_3023.webp?v=1787127214"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 2495,
        "inventoryQty": 1
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/babolat-court-backpack-hero",
    "inStock": true
  },
  {
    "id": "babolat-court-s",
    "title": "Babolat Court S",
    "brand": "Babolat",
    "category": "bags",
    "collectionSlug": "bags",
    "price": 2495,
    "level": "All Levels",
    "description": "Durable court-ready Babolat Court S designed to protect rackets, apparel, and match essentials.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/Untitled_design_2_aefcff79-f36f-4b5e-9f91-8ba8d95dde5f.webp?v=1787127052",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/Untitled_design_2_aefcff79-f36f-4b5e-9f91-8ba8d95dde5f.webp?v=1787127052",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/42_0482b25e-dc3b-4741-8c36-69a538a9dc90.webp?v=1787127052"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 2495,
        "inventoryQty": 1
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/babolat-court-s",
    "inStock": true
  },
  {
    "id": "nox-luxury-master-backpack",
    "title": "NOX Luxury Master Backpack",
    "brand": "NOX",
    "category": "bags",
    "collectionSlug": "bags",
    "price": 2995,
    "level": "All Levels",
    "description": "The newly introduced Master Series by NOX represents one of the brand’s most exclusive and premium product ranges to date, and the Luxury Master Series Backpack is no exception.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/nozzz.png?v=1787122733",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/nozzz.png?v=1787122733",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/mochila-luxury-master-series-mocluxmaster-8436603198042-883163_932cd269-b4b8-455d-aa2d-2d3e94d8d148.webp?v=1787122733",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/mochila-luxury-master-series-mocluxmaster-8436603198042-113468_2bfc0db3-8d90-4ee1-9e71-89b2ebe0e724.webp?v=1787122733",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/mochila-luxury-master-series-mocluxmaster-8436603198042-379848_32f8551c-68a5-436a-84a6-b7140385959f.webp?v=1787122733",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/mochila-luxury-master-series-mocluxmaster-8436603198042-624839_d47b634e-b09d-48e4-a54c-2abfd8cff673.jpg?v=1787122733",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/mochila-luxury-master-series-mocluxmaster-8436603198042-699874_82de5128-6d06-4ad8-8533-4a4cb8fbc9f7.webp?v=1787122733"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 2995,
        "inventoryQty": 1
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/nox-luxury-master-backpack",
    "inStock": true
  },
  {
    "id": "ml10-team-bag-black-blue",
    "title": "NOX ML10 Team Bag Black · Blue",
    "brand": "NOX",
    "category": "bags",
    "collectionSlug": "bags",
    "price": 2495,
    "level": "All Levels",
    "description": "Durable court-ready NOX ML10 Team Bag Black · Blue designed to protect rackets, apparel, and match essentials.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/4_0bbe5526-cb20-4f45-8a68-0982e822cfd0.png?v=1787122731",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/4_0bbe5526-cb20-4f45-8a68-0982e822cfd0.png?v=1787122731",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/5_2efb9caf-480e-4b9a-9c3e-a9b9cb137ee0.png?v=1787122731",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/BPML10TEBLBL_5.png?v=1787122731",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/BPML10TEBLBL_3.png?v=1787122731"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 2495,
        "inventoryQty": 1,
        "sku": "BPML10TEBLBL"
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/ml10-team-bag-black-blue",
    "inStock": true
  },
  {
    "id": "nox-at10-team-backpack-grey",
    "title": "NOX AT10 Team Backpack - Grey",
    "brand": "NOX",
    "category": "bags",
    "collectionSlug": "bags",
    "price": 1995,
    "level": "All Levels",
    "description": "Engineered for the modern athlete and designed with Premier Padel star Agustín Tapia, the NOX AT10 Team Backpack in Grey offers a perfect blend of quality, functionality, and comfort.",
    "specs": {
      "Color": "Grey",
      "Capacity": "28 Liters",
      "Dimensions": "48 x 33 x 20 cm"
    },
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/nox_bagg.png?v=1787659154",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/nox_bagg.png?v=1787659154",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/Screenshot_2026-06-05_at_18.00.50.png?v=1787122733",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/Screenshot_2026-06-05_at_18.01.40.png?v=1787122734"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 1995,
        "inventoryQty": 1
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/nox-at10-team-backpack-grey",
    "inStock": true
  },
  {
    "id": "adidas-padel-replacement-grip-white",
    "title": "Adidas Padel Replacement Grip White",
    "brand": "Adidas",
    "category": "accessories",
    "collectionSlug": "accessories",
    "price": 299,
    "level": "All Levels",
    "description": "Find the right replacement grip for any racquet with the adidas Padel Replacement Grip. This grip features a high durability for a longer lasting grip and great feel for added comfort.",
    "specs": {
      "Dimensions": "72 cm length x 2.5 cm width",
      "Profile": "1.8 mm"
    },
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/rs.webp?v=1787059596",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/rs.webp?v=1787059596"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 299,
        "inventoryQty": 3
      }
    ],
    "totalStock": 3,
    "externalUrl": "https://padelx.co.za/products/adidas-padel-replacement-grip-white",
    "inStock": true
  },
  {
    "id": "adidas-black-wristband",
    "title": "adidas Black Wristband",
    "brand": "Adidas",
    "category": "accessories",
    "collectionSlug": "accessories",
    "price": 269,
    "level": "All Levels",
    "description": "Official court accessory stocked at PadelX Somerset West for reliable match-day performance.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/224868118-1200-1600.webp?v=1787054846",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/224868118-1200-1600.webp?v=1787054846"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 269,
        "inventoryQty": 3
      }
    ],
    "totalStock": 3,
    "externalUrl": "https://padelx.co.za/products/adidas-black-wristband",
    "inStock": true
  },
  {
    "id": "adidas-overgrip-3-pack-2",
    "title": "Adidas Overgrip 3 pack, Pink",
    "brand": "Adidas",
    "category": "accessories",
    "collectionSlug": "accessories",
    "price": 249,
    "level": "All Levels",
    "description": "Introducing the ADIDAS Overgrip 3 pack, meticulously crafted to elevate your gameplay to new heights. Designed with precision engineering and cutting-edge technology, these overgrips are a must-have accessory for every Padel enthusiast.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/ADIDAS-Overgrip-3-Pack-pink.jpg?v=1787058697",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/ADIDAS-Overgrip-3-Pack-pink.jpg?v=1787058697"
    ],
    "optionName": "Color",
    "variants": [
      {
        "label": "Pink",
        "price": 249,
        "inventoryQty": 2,
        "sku": "AC2BA1PK"
      }
    ],
    "totalStock": 2,
    "externalUrl": "https://padelx.co.za/products/adidas-overgrip-3-pack-2",
    "inStock": true
  },
  {
    "id": "adidas-grip-3-pack-black",
    "title": "Adidas Overgrip 3 pack, Black",
    "brand": "Adidas",
    "category": "accessories",
    "collectionSlug": "accessories",
    "price": 249,
    "level": "All Levels",
    "description": "Elevate your Padel game with the Adidas Overgrip 3 pack, an essential addition to your racket gear arsenal.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/ADIDAS-over-grip-black.jpg?v=1787058694",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/ADIDAS-over-grip-black.jpg?v=1787058694"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 249,
        "inventoryQty": 3,
        "sku": "AC2BA1BK"
      }
    ],
    "totalStock": 3,
    "externalUrl": "https://padelx.co.za/products/adidas-grip-3-pack-black",
    "inStock": true
  },
  {
    "id": "adidas-clear-frame-protector-1",
    "title": "Adidas Clear Frame Protector",
    "brand": "Adidas",
    "category": "accessories",
    "collectionSlug": "accessories",
    "price": 249,
    "level": "All Levels",
    "description": "This clear protector gives your racket the best possible protection. Made with a 3M adhesive sticker, it is easy to apply and long lasting. It is light and resistant and protects your racket during your most daring shots. Made from 100% polyurethane.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/ADIDAS-black-frame-transparent2.jpg?v=1787055606",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/ADIDAS-black-frame-transparent2.jpg?v=1787055606",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/ADIDAS-black-frame-transparent1.jpg?v=1787055606"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 249,
        "inventoryQty": 2,
        "sku": "AC2BA0-CLEAR"
      }
    ],
    "totalStock": 2,
    "externalUrl": "https://padelx.co.za/products/adidas-clear-frame-protector-1",
    "inStock": true
  },
  {
    "id": "adidas-overgrip-red",
    "title": "ADIDAS OVERGRIP red",
    "brand": "Adidas",
    "category": "accessories",
    "collectionSlug": "accessories",
    "price": 80,
    "level": "All Levels",
    "description": "Official court accessory stocked at PadelX Somerset West for reliable match-day performance.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/Overgrip_red_1024x_b147bd93-b530-4225-bd59-e4840b99da9e.webp?v=1787058558",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/Overgrip_red_1024x_b147bd93-b530-4225-bd59-e4840b99da9e.webp?v=1787058558"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 80,
        "inventoryQty": 1,
        "sku": "AC2TA2"
      }
    ],
    "totalStock": 1,
    "externalUrl": "https://padelx.co.za/products/adidas-overgrip-red",
    "inStock": true
  },
  {
    "id": "bullpadel-pascal-box",
    "title": "Bullpadel Pascal Box",
    "brand": "Bullpadel",
    "category": "accessories",
    "collectionSlug": "accessories",
    "price": 1650,
    "level": "All Levels",
    "description": "An absolute necessity if you want to save on purchasing balls and save on using more rubber. If you are tired of soft Padel balls that lose their pressure after every game, this product is an absolute must.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/PG-bullpadel-pascal-box2.jpg?v=1787128661",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/PG-bullpadel-pascal-box2.jpg?v=1787128661",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/PG-bullpadel-pascal-box.jpg?v=1787128662",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/PG-bullpadel-pascal-box3.jpg?v=1787128661",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/PG-bullpadel-pascal-box4.jpg?v=1787128661"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 1650,
        "inventoryQty": 2,
        "sku": "458542"
      }
    ],
    "totalStock": 2,
    "externalUrl": "https://padelx.co.za/products/bullpadel-pascal-box",
    "inStock": true,
    "badge": "Pro Pick"
  },
  {
    "id": "bullpadel-multi-coloured-single-grips",
    "title": "Bullpadel Overgrip",
    "brand": "Bullpadel",
    "category": "accessories",
    "collectionSlug": "accessories",
    "price": 80,
    "level": "All Levels",
    "description": "Enhance your grip and comfort on the padel court with the Bullpadel Single Smooth Overgrips. Designed to combat sweat and provide superior moisture absorption, these overgrips ensure a stronger and more secure hold during intense matches.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/PG-BULLPADEL-grip-black.jpg?v=1787128662",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/PG-BULLPADEL-grip-black.jpg?v=1787128662",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/PG-BULLPADEL-grip-white_9331881d-96f5-40b3-8f58-7a257ad888cf.jpg?v=1787128663",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/PG-BULLPADEL-grip-black_1358ce96-d979-4ef9-99b0-0d47641baf76.jpg?v=1787128663",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/PG-BULLPADEL-grip-white.jpg?v=1787128662"
    ],
    "optionName": "Color",
    "variants": [
      {
        "label": "Black Smooth",
        "price": 80,
        "inventoryQty": 21,
        "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/PG-BULLPADEL-grip-black.jpg?v=1787128662"
      },
      {
        "label": "White Smooth",
        "price": 80,
        "inventoryQty": 13,
        "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/PG-BULLPADEL-grip-white_9331881d-96f5-40b3-8f58-7a257ad888cf.jpg?v=1787128663"
      }
    ],
    "totalStock": 34,
    "externalUrl": "https://padelx.co.za/products/bullpadel-multi-coloured-single-grips",
    "inStock": true
  },
  {
    "id": "hexagon-grip",
    "title": "Hexagon Grip",
    "brand": "Outer Armour",
    "category": "accessories",
    "collectionSlug": "accessories",
    "price": 450,
    "level": "All Levels",
    "description": "Official court accessory stocked at PadelX Somerset West for reliable match-day performance.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/32553aa8-e7bd-4e1d-ba8c-ac25c96d1819_0d3b2368-8360-4da8-a672-0291e3aa68ea.webp?v=1787564983",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/32553aa8-e7bd-4e1d-ba8c-ac25c96d1819_0d3b2368-8360-4da8-a672-0291e3aa68ea.webp?v=1787564983",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/bc8cefe9-f2d1-4663-b062-b2c2358fbe71.webp?v=1787564983"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 450,
        "inventoryQty": 5
      }
    ],
    "totalStock": 5,
    "externalUrl": "https://padelx.co.za/products/hexagon-grip",
    "inStock": true
  },
  {
    "id": "outer-armour-hexon-grip",
    "title": "OUTER ARMOUR HEXON GRIP",
    "brand": "Outer Armour",
    "category": "accessories",
    "collectionSlug": "accessories",
    "price": 450,
    "level": "All Levels",
    "description": "Official court accessory stocked at PadelX Somerset West for reliable match-day performance.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/32553aa8-e7bd-4e1d-ba8c-ac25c96d1819.webp?v=1787131040",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/32553aa8-e7bd-4e1d-ba8c-ac25c96d1819.webp?v=1787131040",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/3047674f-c834-4d18-ad85-6b17660780c2.webp?v=1787131040"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 450,
        "inventoryQty": 4
      }
    ],
    "totalStock": 4,
    "externalUrl": "https://padelx.co.za/products/outer-armour-hexon-grip",
    "inStock": true,
    "badge": "Pro Pick"
  },
  {
    "id": "outer-armour-frame-protector-1",
    "title": "Outer Armour Frame Protector, Clear",
    "brand": "Outer Armour",
    "category": "accessories",
    "collectionSlug": "accessories",
    "price": 185,
    "level": "All Levels",
    "description": "Introducing Outer Armour's Padel Racket Frame Protector. The ultimate protection for your racket. Designed and manufactured with precision and durability in mind, this high-performance racket protector ensures maximum resilience against impacts and scratches.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/139.jpg?v=1787131277",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/139.jpg?v=1787131277",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/141.jpg?v=1787131278",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/142.jpg?v=1787131278"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 185,
        "inventoryQty": 7
      }
    ],
    "totalStock": 7,
    "externalUrl": "https://padelx.co.za/products/outer-armour-frame-protector-1",
    "inStock": true
  },
  {
    "id": "overgrip-orange",
    "title": "Outer Armour Overgrip, Orange",
    "brand": "Outer Armour",
    "category": "accessories",
    "collectionSlug": "accessories",
    "price": 150,
    "level": "All Levels",
    "description": "Outer Armour Overgrips are engineered for ultimate comfort, superior shock absorption, and unbeatable sweat resistance. Available in sleek White, classic Black, bold Blue, and vibrant Orange, this Overgrip delivers the perfect balance of style and performance.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/13_bd375c57-adab-488b-aecc-57c698ff3df0.jpg?v=1787131282",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/13_bd375c57-adab-488b-aecc-57c698ff3df0.jpg?v=1787131282",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/14_06c4941e-6435-4de5-96d8-c49f3343beb4.jpg?v=1787131281",
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/15_cf0240e3-bbe2-41f9-9c82-cb1e42fe7154.jpg?v=1787131282"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 150,
        "inventoryQty": 7
      }
    ],
    "totalStock": 7,
    "externalUrl": "https://padelx.co.za/products/overgrip-orange",
    "inStock": true
  },
  {
    "id": "outer-armour-single-perforated-grip",
    "title": "OUTER ARMOUR Single perforated grip",
    "brand": "Outer Armour",
    "category": "accessories",
    "collectionSlug": "accessories",
    "price": 60,
    "level": "All Levels",
    "description": "Official court accessory stocked at PadelX Somerset West for reliable match-day performance.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/outerarmourgrip_1440x_7a7f9947-39a7-4cbb-b8e8-026cb509d229.webp?v=1787131285",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/outerarmourgrip_1440x_7a7f9947-39a7-4cbb-b8e8-026cb509d229.webp?v=1787131285"
    ],
    "optionName": "Color",
    "variants": [
      {
        "label": "clear",
        "price": 60,
        "inventoryQty": 50
      },
      {
        "label": "black",
        "price": 60,
        "inventoryQty": 60
      }
    ],
    "totalStock": 110,
    "externalUrl": "https://padelx.co.za/products/outer-armour-single-perforated-grip",
    "inStock": true
  },
  {
    "id": "outer-armour-singles-copy",
    "title": "OUTER ARMOUR Singles",
    "brand": "Outer Armour",
    "category": "accessories",
    "collectionSlug": "accessories",
    "price": 60,
    "level": "All Levels",
    "description": "Official court accessory stocked at PadelX Somerset West for reliable match-day performance.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/outerarmourgrip_1440x_7a7f9947-39a7-4cbb-b8e8-026cb509d229.webp?v=1787131285",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/outerarmourgrip_1440x_7a7f9947-39a7-4cbb-b8e8-026cb509d229.webp?v=1787131285"
    ],
    "optionName": "Color",
    "variants": [
      {
        "label": "clear",
        "price": 60,
        "inventoryQty": 0
      },
      {
        "label": "black",
        "price": 60,
        "inventoryQty": 24
      }
    ],
    "totalStock": 24,
    "externalUrl": "https://padelx.co.za/products/outer-armour-singles-copy",
    "inStock": true
  },
  {
    "id": "4on-totalgrip-spray",
    "title": "4on TotalGrip Spray",
    "brand": "4on",
    "category": "accessories",
    "collectionSlug": "accessories",
    "price": 550,
    "level": "All Levels",
    "description": "4on TotalGrip Spray – Maximum Grip for Every Game Gain the competitive edge with 4on TotalGrip Spray, engineered for padel players who demand total control in every match.",
    "image": "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/GripSpray.png?v=1787132830",
    "images": [
      "https://cdn.shopify.com/s/files/1/0730/6303/9295/files/GripSpray.png?v=1787132830"
    ],
    "variants": [
      {
        "label": "Default",
        "price": 550,
        "inventoryQty": 7,
        "sku": "7300009078974"
      }
    ],
    "totalStock": 7,
    "externalUrl": "https://padelx.co.za/products/4on-totalgrip-spray",
    "inStock": true,
    "badge": "Pro Pick"
  }
];
