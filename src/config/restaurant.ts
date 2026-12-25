export interface RestaurantConfig {
  name: string;
  prefix: string;
  mainTitle: string;
  subLabel: string;
  taglineLine1: string;
  taglineLine2: string;
  tagline: string;
  welcomeTitle: string;
  welcomeQuote: string;
  welcomeMessage: string[];
  welcomeHighlights: { title: string; detail: string }[];
  currency: string;
  closingHeadline: string;
  closingMessage: string;
  notes: string[];
  address: string;
  phone: string;
  instagram: string;
  hours: string;
  qrNote: string;
}

export const restaurantConfig: RestaurantConfig = {
  name: 'Hotel Pavitram',
  prefix: 'HOTEL',
  mainTitle: 'PAVITRAM',
  subLabel: 'PURE VEG RESTAURANT',
  taglineLine1: 'Crafted with Passion,',
  taglineLine2: 'Served with Love.',
  tagline: 'Crafted with Passion, Served with Love.',
  welcomeTitle: 'Welcome to Hotel Pavitram',
  welcomeQuote:
    'Fresh vegetarian ingredients, cherished family recipes, and warm hospitality brought together on every plate.',
  welcomeMessage: [
    'At Hotel Pavitram, every dish is prepared fresh to order using handpicked seasonal vegetables, aromatic spices, and pure vegetarian kitchens crafted with care.',
    'Whether you are gathering for comforting Maharashtrian classics, smoky tandoor platters, or celebratory biryanis, we invite you to relax and savour every moment.',
  ],
  welcomeHighlights: [
    { title: '100% Pure Veg', detail: 'Dedicated vegetarian kitchen & utensils.' },
    { title: 'Freshly Prepared', detail: 'Cooked to order with fragrant spices.' },
    { title: 'Warm Hospitality', detail: 'Ideal for family dining & celebrations.' },
  ],
  currency: '₹',
  closingHeadline: 'Thank You for Dining With Us',
  closingMessage: 'We Look Forward to Serving You Again',
  notes: [
    'Please allow 15-20 minutes for serving.',
    'Orders once placed cannot be cancelled.',
    'Outside food and drinks are not allowed.',
    'We use pure vanaspati oil for all preparations.',
    'All types of party orders accepted.',
  ],
  address: '[ADD FULL ADDRESS]',
  phone: '[ADD PHONE NUMBER]',
  instagram: '[ADD INSTAGRAM HANDLE]',
  hours: '[ADD OPENING HOURS]',
  qrNote: '[ADD QR CODE]',
};
