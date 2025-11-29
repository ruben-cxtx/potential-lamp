export type BillingCycle = 'monthly' | 'yearly';

export interface PricingPlan {
    id: string;
    name: string;
    monthlyPrice: number;
    description: string;
    features: string[];
    isMostPopular: boolean;
    color: string;
}


export const clothingPlans: PricingPlan[] = [
  {
    id: 'essentials',
    name: 'Essentials Box',
    monthlyPrice: 39,
    description:
      'Minimalist basics for everyday wear, curated around your fit and favorite colors.',
    features: [
      '1–2 essential pieces per month (tees, polos, basic shirts)',
      'Style quiz to learn your fit and colors',
      'Free size exchanges',
      'Cancel or pause anytime',
    ],
    isMostPopular: true,
    color: "bg-cyan-700"
  },
  {
    id: 'smart-casual',
    name: 'Smart Casual Box',
    monthlyPrice: 69,
    description:
      'Smart-casual outfits for work, dates and going out. Clean, versatile, easy to combine.',
    features: [
      '2–3 curated pieces per month (shirts, chinos, knitwear)',
      'Outfits built around your lifestyle (work / weekends)',
      'Priority style recommendations via app',
      'Free returns on unwanted items',
    ],
    isMostPopular: true,
    color: "bg-emerald-600"
  },
  {
    id: 'streetstyle',
    name: 'Streetstyle Box',
    monthlyPrice: 79,
    description:
      'Modern streetwear fits: relaxed silhouettes, graphic pieces and statement items.',
    features: [
      '2–3 streetwear pieces per month (hoodies, cargos, overshirts)',
      'Curated by a dedicated streetwear stylist',
      'Early access to limited drops',
      'Member-only discounts on extra items',
    ],
    isMostPopular: false,
    color: "bg-indigo-600"
  },
  {
    id: 'luxury',
    name: 'Luxury Capsule',
    monthlyPrice: 149,
    description:
      'Premium fabrics and elevated pieces to slowly build a timeless, high-end wardrobe.',
    features: [
      '1–2 premium pieces per month (wool, linen, cashmere, leather accents)',
      'Personal stylist video call every quarter',
      'Priority shipping & dedicated support',
      'Exclusive access to limited capsule collections',
    ],
    isMostPopular: false,
    color: "bg-yellow-800"
  },
];
