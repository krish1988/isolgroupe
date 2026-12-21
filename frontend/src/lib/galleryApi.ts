export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  imageUrl: string;
  fileName?: string;
  featured: boolean;
  createdAt: string;
}

export const GALLERY_CATEGORIES = [
  'Isolation ITE',
  'Isolation Intérieure',
  'Façade & Ravalement',
  'Maçonnerie',
  'Rénovation Intérieure',
  'Salle de Bains',
  'Électricité',
] as const;

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  'https://itdihktltzmoulmdbkeh.supabase.co/functions/v1/api';

export function getApiOrigin(): string {
  return API_BASE_URL.replace(/\/api\/?$/, '');
}

export function resolveGalleryImageUrl(imageUrl: string): string {
  if (!imageUrl) return '/images/hero.jpg';
  if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://') || imageUrl.startsWith('data:')) {
    return imageUrl;
  }
  if (imageUrl.startsWith('/uploads/')) {
    return `${getApiOrigin()}${imageUrl}`;
  }
  return imageUrl;
}

export const FALLBACK_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'GAL-SEED-01',
    title: 'Villa Contemporaine — Isolation ITE & Enduit Minéral',
    category: 'Isolation ITE',
    location: 'Huningue (68330)',
    description:
      'Enveloppe thermique complète 140mm sous enduit taloché blanc pur avec parement pierre naturelle et éclairage architectural.',
    imageUrl: '/images/hero.jpg',
    featured: true,
    createdAt: '2026-10-12T10:00:00.000Z',
  },
  {
    id: 'GAL-SEED-02',
    title: 'Ravalement Complet & Volets Bleu Alsace',
    category: 'Façade & Ravalement',
    location: 'Saint-Louis (68300)',
    description:
      'Traitement curatif des fissures, enduit hydrofuge microporeux et remise en peinture siloxane des boiseries extérieures.',
    imageUrl: '/images/after_facade.jpg',
    featured: false,
    createdAt: '2026-10-08T14:30:00.000Z',
  },
  {
    id: 'GAL-SEED-03',
    title: 'Pose d’Isolant Graphité Haute Performance',
    category: 'Isolation ITE',
    location: 'Village-Neuf (68128)',
    description:
      "Suppression intégrale des ponts thermiques et amélioration du DPE de classe F vers classe B avec aides MaPrimeRénov'.",
    imageUrl: '/images/isolation.jpg',
    featured: false,
    createdAt: '2026-10-02T09:15:00.000Z',
  },
  {
    id: 'GAL-SEED-04',
    title: 'Séjour Ouvert, Escalier Acier & Carrelage XXL',
    category: 'Rénovation Intérieure',
    location: 'Mulhouse (68100)',
    description:
      'Ouverture de mur porteur avec poutrelle IPN, pose de dalles grand format rectifiées, plâtrerie acoustique et éclairage LED.',
    imageUrl: '/images/renovation.jpg',
    featured: true,
    createdAt: '2026-09-25T16:45:00.000Z',
  },
  {
    id: 'GAL-SEED-05',
    title: 'Salle de Bains Prestige & Douche à l’Italienne',
    category: 'Salle de Bains',
    location: 'Blotzheim (68730)',
    description:
      'Conception clé en main avec étanchéité SPEC, receveur extra-plat, robinetterie encastrée et meuble vasque suspendu.',
    imageUrl: '/images/bathroom.jpg',
    featured: false,
    createdAt: '2026-09-18T11:20:00.000Z',
  },
  {
    id: 'GAL-SEED-06',
    title: 'Tableau Divisionnaire & Mise aux Normes NF C 15-100',
    category: 'Électricité',
    location: 'Frontière Bâle (CH)',
    description:
      'Mise en sécurité complète, protections différentielles 30mA, domotique d’éclairage et attestation Consuel.',
    imageUrl: '/images/electricite.jpg',
    featured: false,
    createdAt: '2026-09-10T08:40:00.000Z',
  },
];

