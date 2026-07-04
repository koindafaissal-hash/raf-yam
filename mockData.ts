// src/types/ecommerce.ts
export interface Product {
  id: string;
  name: string;
  category: 'ville' | 'mocassins' | 'derbies' | 'richelieus' | 'bottines' | 'sneakers' | 'sandales';
  price: number;
  description: string;
  features: string[];
  sizes: number[];
  colors: { name: string; hex: string }[];
  images: string[];
  stock: number;
  rating: number;
  reviews: Review[];
  isNew?: boolean;
  isBestSeller?: boolean;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface CartItem {
  product: Product;
  selectedSize: number;
  selectedColor: string;
  quantity: number;
}

// src/data/mockData.ts
import { Product } from '@/types/ecommerce';

export const RAFYAM_PRODUCTS: Product[] = [
  {
    id: 'raf-001',
    name: 'Le Richelieu Impérial Kadiogo',
    category: 'richelieus',
    price: 245000,
    description: 'Façonné à la main dans un cuir de veau pleine fleur patiné. Un soulier d’apparat doté d’une trépointe cousue Goodyear, alliant prestige burkinabè et rigueur artisanale.',
    features: ['Cuir de veau français sélectionné', 'Cousu Goodyear authentique', 'Semelle en cuir tannage végétal', 'Doublure intégrale en cuir de tannerie italienne'],
    sizes: [40, 41, 42, 43, 44, 45],
    colors: [{ name: 'Brun Cuir Patiné', hex: '#5C4033' }, { name: 'Noir Profond', hex: '#0A0A0A' }],
    images: ['/images/products/richelieu-brown-1.jpg', '/images/products/richelieu-brown-2.jpg'],
    stock: 7,
    rating: 4.9,
    reviews: [
      { id: 'rev-1', userName: 'Oumarou B.', rating: 5, comment: 'Une cambrure exceptionnelle. La patine brun cuir attire tous les regards lors des sommets d’affaires.', date: '2026-05-12', verified: true }
    ],
    isBestSeller: true
  },
  {
    id: 'raf-002',
    name: 'Le Mocassin Prestige Wogodogo',
    category: 'mocassins',
    price: 185000,
    description: 'Le parfait équilibre entre aisance contemporaine et distinction. Cuir suédé ultra-souple et mors doré brossé, idéal pour les soirées chaudes et élégantes de Ouagadougou.',
    features: ['Cuir suédé premium traité anti-taches', 'Mors métallique finition Or fin 24k', 'Montage tubulaire ultra-confort', 'Semelle picots gomme haute densité'],
    sizes: [39, 40, 41, 42, 43, 44],
    colors: [{ name: 'Noir Anthracite', hex: '#1C1C1C' }, { name: 'Brun Tabac', hex: '#6E473B' }],
    images: ['/images/products/mocassin-black-1.jpg'],
    stock: 14,
    rating: 4.8,
    reviews: [
      { id: 'rev-2', userName: 'Dr. Sawadogo', rating: 5, comment: 'Un confort inégalé dès le premier jour. Le service de livraison à Ouaga est irréprochable.', date: '2026-06-01', verified: true }
    ],
    isNew: true
  },
  {
    id: 'raf-003',
    name: 'La Bottine Sahara Luxe',
    category: 'bottines',
    price: 295000,
    description: 'Une bottine Chelsea revisitée pour l’homme de pouvoir. Lignes tendues, cuir grainé d’exception et élastiques latéraux dissimulés sous des lamelles de cuir.',
    features: ['Cuir grainé de prestige', 'Élastiques haute résilience invisibles', 'Double cambrure de soutien', 'Tire-botte en soie technique'],
    sizes: [41, 42, 43, 44],
    colors: [{ name: 'Noir Profond', hex: '#0A0A0A' }],
    images: ['/images/products/bottine-black-1.jpg'],
    stock: 3,
    rating: 5.0,
    reviews: [],
    isBestSeller: false
  }
];
