
export const PLANS = [
  {
    id: 'plus', name: 'PLUS', blurb: 'For learners just getting started', price: '19.90', icon: 'rocket',
    features: ['Access to 5 premium courses', 'Downloadable course material', 'Community access', 'Instant access'],
  },
  {
    id: 'premium', name: 'PREMIUM', blurb: 'For serious, career-focused learners', price: '39.90', icon: 'crown', featured: true,
    features: ['Access to 10 premium courses', 'Downloadable course material', 'Certificate of completion', 'Instant access'],
  },
  {
    id: 'diamond', name: 'DIAMOND', blurb: 'For teams and institutions', price: '69.90', icon: 'diamond',
    features: ['Access to 20 premium courses', 'Downloadable course material', 'Certificate of completion', 'Priority support'],
  },
];

export const CURRENCY_SYMBOL = 'R$'; // Stripe prices are created in BRL

export const ICONS = {
  rocket: 'M14 3c3.5 0 7 .5 7 .5S21 7 21 10c0 2-2 4-4 5l-3-3 2-4-3 1-3 3-3-3 3-3c1.2-.8 2.8-1 5-1zM8 15l-3 4 4-1 1-2-2-1z',
  crown: 'M3 8l4.5 4L12 5l4.5 7L21 8l-2 10H5L3 8zm2.5 12h13v2h-13v-2z',
  diamond: 'M6 3h12l4 6-10 12L2 9l4-6zm1.5 2L5 9h4l1.5-4h-3zm5 0L14 9h5l-2.5-4h-4zM5.5 11l6.5 8 6.5-8h-13z',
};
