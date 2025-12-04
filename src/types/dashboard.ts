// src/data/stats.ts

// Which "view" is active (for your sidebar buttons)
export type StatView = 'overview' | 'customers' | 'revenue';

// Shape of a single stat card
export interface StatCardData {
  id: string;
  label: string;
  value: string;
  helperText?: string; // e.g. "vs last month"
}

// --- Overview stats ---

export const overviewStats: StatCardData[] = [
  {
    id: 'active-subscribers',
    label: 'Active Subscribers',
    value: '1,248',
    helperText: '+8.4% vs last month',
  },
  {
    id: 'mrr',
    label: 'Monthly Recurring Revenue',
    value: '$32,400',
    helperText: '+$2,150 vs last month',
  },
  {
    id: 'boxes-shipped',
    label: 'Boxes Shipped This Month',
    value: '842',
    helperText: '76% already delivered',
  },
  {
    id: 'avg-items-kept',
    label: 'Avg Items Kept per Box',
    value: '3.2',
    helperText: 'Higher than 2.7 last month',
  },
];

// --- Customers & Styles stats ---

export const customerStats: StatCardData[] = [
  {
    id: 'new-subscribers',
    label: 'New Subscribers (This Month)',
    value: '132',
    helperText: 'Most from referral links',
  },
  {
    id: 'churn-rate',
    label: 'Churn Rate',
    value: '4.1%',
    helperText: 'Goal: keep under 5%',
  },
  {
    id: 'top-style-profile',
    label: 'Most Popular Style Profile',
    value: 'Smart Casual',
    helperText: '42% of active subscribers',
  },
  {
    id: 'top-plan',
    label: 'Top Plan',
    value: 'Smart Casual Box',
    helperText: '67% of new sign-ups',
  },
];

// --- Revenue & Operations stats ---

export const revenueStats: StatCardData[] = [
  {
    id: 'arpu',
    label: 'Avg Revenue per User (ARPU)',
    value: '$26.90',
    helperText: 'Last month: $24.30',
  },
  {
    id: 'return-rate',
    label: 'Return Rate',
    value: '17%',
    helperText: 'Target: under 20%',
  },
  {
    id: 'on-time-delivery',
    label: 'On-time Delivery Rate',
    value: '96%',
    helperText: 'Across all carriers',
  },
  {
    id: 'support-tickets',
    label: 'Support Tickets (This Week)',
    value: '28',
    helperText: 'Most about sizing & exchange',
  },
];

// Optional helper if you want to grab stats by view easily
export const statsByView: Record<StatView, StatCardData[]> = {
  overview: overviewStats,
  customers: customerStats,
  revenue: revenueStats,
};
