import type { ImageSourcePropType } from 'react-native';

import { AppImages } from '@/constants/images';

export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: ImageSourcePropType;
  content: string;
  tag: string;
  accent: string;
  pullQuote: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'Clarity in wholesale documentation',
    excerpt: 'Why consistent line descriptions and delivery notes make fulfilment faster for everyone.',
    date: '2026-04-02',
    readTime: '4 min',
    image: AppImages.blogB1,
    tag: 'Operations',
    accent: '#1B7A8F',
    pullQuote:
      'A perfect PDF is not decoration — it is a shared source of truth across buyers, planners, and the dock.',
    content:
      'Wholesale works best when every party shares the same picture of the order. Clear product names, pack sizes, and delivery windows reduce back-and-forth and help your despatch run smoothly. In P3 Services we encourage you to add concise notes in the app so your order PDF reflects the full intent of the request.',
  },
  {
    id: 'b2',
    title: 'Building predictable lead times',
    excerpt: 'How recurring patterns help suppliers plan capacity and keep shelves stocked.',
    date: '2026-03-18',
    readTime: '3 min',
    image: AppImages.blogB2,
    tag: 'Rhythm',
    accent: '#D4A24C',
    pullQuote: 'Cadence is a courtesy to supply chains — it turns guesswork into capacity.',
    content:
      'Repeat trade becomes easier when order cadence is visible. If you have standing requirements, use the order notes to describe your weekly or monthly pattern. Our team can align fulfillment expectations without advertising prices in the app — the focus stays on what you need and when.',
  },
  {
    id: 'b3',
    title: 'Sustainability in packaging choices',
    excerpt: 'Practical options many wholesale buyers consider when ordering consumables and packaging.',
    date: '2026-02-27',
    readTime: '5 min',
    image: AppImages.blogB3,
    tag: 'Sourcing',
    accent: '#2D8B7A',
    pullQuote:
      'Intent beats defaults — a single sentence on material preference can realign a whole shipment.',
    content:
      'Packaging can be a major line item in wholesale. Many trade customers now prefer to specify material preferences in their order notes. While we do not list pricing in this app, you can state whether you are open to alternative grades or pack formats when operations allow — it helps the team match your values with available stock.',
  },
];

export const featuredBlogIds = ['b1', 'b2', 'b3'] as const;

export function getFeaturedBlogs(): BlogPost[] {
  return featuredBlogIds
    .map((id) => BLOG_POSTS.find((p) => p.id === id))
    .filter((p): p is BlogPost => p != null);
}

export function getBlogById(id: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.id === id);
}
