import type { ImageSourcePropType } from 'react-native';

import { AppImages } from '@/constants/images';

export type CatalogItem = {
  id: string;
  name: string;
  description: string;
  longBody: string;
  image: ImageSourcePropType;
  category: 'product' | 'service';
  badge?: string;
  specs: string[];
  /** Hex for detail UI accents */
  accent: string;
};

export const PRODUCTS: CatalogItem[] = [
  {
    id: 'p1',
    name: 'Bulk dry goods (mixed cartons)',
    description: 'Assorted non-perishables for retail and distribution — configurable at order.',
    longBody:
      'Curated dry goods in mixed cartons for wholesale fulfilment. Ideal when you need breadth without hand-picking every SKU in-app. Use line notes to flag allergens, rotation, or display priorities. Pallets are built to trade packing standards; confirm preferred carton counts in your order request.',
    image: AppImages.productP1,
    category: 'product',
    badge: 'Core line',
    specs: ['Wholesale only', 'Mixed SKU', 'Rotation-friendly'],
    accent: '#2D8B7A',
  },
  {
    id: 'p2',
    name: 'Wholesale storage & display',
    description: 'Durable display and back-of-house storage for stock rooms.',
    longBody:
      'Heavy-duty racking, modular shelving, and trade floor displays that survive real wholesale traffic. Finishes and depths vary by season; reference your usual footprint in the line notes. Great for new store rollouts or back-room refits when you are scaling square footage without publishing prices in a catalogue.',
    image: AppImages.productP2,
    category: 'product',
    badge: 'Display',
    specs: ['Modular', 'High load', 'Trade finish'],
    accent: '#0F5C6E',
  },
  {
    id: 'p3',
    name: 'Consumables & packaging',
    description: 'Paper, packaging, and consumables in wholesale quantities.',
    longBody:
      'A consolidated request lane for the consumable stack: outer packaging, void fill, labels, and disposables. Bundle sizes are confirmed offline — this app is your structured request, not a price list. Note preferred materials or compliance marks in the line detail field.',
    image: AppImages.productP3,
    category: 'product',
    badge: 'Recurring',
    specs: ['Bulk pack', 'Compliance OK', 'Low waste options'],
    accent: '#B8573A',
  },
  {
    id: 'p4',
    name: 'Seasonal mixed pallets',
    description: 'Curated mixed pallets for seasonal demand — notes drive the build.',
    longBody:
      'Seasonal merchandising with one consolidated pallet request. The operations team assembles the mix from available wholesale inventory; your PDF becomes the control document for the drop. Add timing, temperature band, and channel (retail vs trade counter) in order notes for clean handover.',
    image: AppImages.productP4,
    category: 'product',
    badge: 'Seasonal',
    specs: ['Mixed pallet', 'Dated window', 'Ops-assigned build'],
    accent: '#5B4B8A',
  },
];

export const SERVICES: CatalogItem[] = [
  {
    id: 's1',
    name: 'Trade account onboarding',
    description: 'Structured setup for new wholesale customers and order preferences.',
    longBody:
      'White-glove onboarding: contacts, despatch rules, and standing references captured once so repeat ordering stays fast. We align to your back-office process — no in-app price negotiation. Expect a human review of your first few PDF requests while preferences settle.',
    image: AppImages.serviceS1,
    category: 'service',
    badge: 'Onboarding',
    specs: ['Dedicated review', 'Preference capture', 'PDF-ready'],
    accent: '#1B7A8F',
  },
  {
    id: 's2',
    name: 'Stock planning consultation',
    description: 'Review usual lines, velocity, and lead times with our planners.',
    longBody:
      'A working session to map your top movers, safety stock posture, and drop cadence. Output is a shared understanding — not a price sheet. Pair this with recurring order notes in the app to keep the rhythm visible to everyone touching fulfilment.',
    image: AppImages.serviceS2,
    category: 'service',
    badge: 'Advisory',
    specs: ['Lead time map', 'Velocity view', 'Cadence options'],
    accent: '#C75D7A',
  },
  {
    id: 's3',
    name: 'Scheduled recurring orders',
    description: 'Standing cadence with notes for repeat trade drops.',
    longBody:
      'Recurring order scaffolding: you define the pattern in plain language, we align delivery windows and change management. P3 Services keeps the “what and when” on your device until you generate a trade PDF. Ideal for customers who order the same product mix on a predictable loop.',
    image: AppImages.serviceS3,
    category: 'service',
    badge: 'Rhythm',
    specs: ['Cadence', 'Change control', 'Drop notes'],
    accent: '#D4A24C',
  },
  {
    id: 's4',
    name: 'Priority despatch',
    description: 'Expedited handling when operations capacity allows.',
    longBody:
      'When timing is the constraint, flag priority despatch in the service line and explain the business driver in your notes. Granting is subject to network capacity — the PDF captures your ask so teams can triage transparently, still without price promises in the app.',
    image: AppImages.serviceS4,
    category: 'service',
    badge: 'Priority',
    specs: ['Time-sensitive', 'Triaged', 'Context-driven'],
    accent: '#2D5A4A',
  },
];

export function getProductById(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}

export function getServiceById(id: string) {
  return SERVICES.find((p) => p.id === id);
}

export const featuredServiceIds = ['s1', 's2', 's3'] as const;
export const featuredProductIds = ['p2', 'p4'] as const;
