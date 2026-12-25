export type BadgeType = "Chef's Special" | 'Best Seller' | 'Must Try';

/**
 * Configure dish badges by dish slug.
 * Note: "Chef's Special" is reserved strictly for the 4 Chef's Recommendations.
 */
export const dishBadges: Record<string, BadgeType> = {
  // The 4 Chef's Recommendations — ONLY these carry "Chef's Special"
  'pavitram-special-biryani': "Chef's Special",
  'shewga-handi': "Chef's Special",
  'paneer-tikka-masala': "Chef's Special",
  'sizzling-brownie': "Chef's Special",

  // Best Sellers
  'manchow-soup': 'Best Seller',
  'masala-papad': 'Best Seller',
  'hara-bhara-kabab': 'Best Seller',
  'veg-crispy': 'Best Seller',
  'classic-paneer-tikka': 'Best Seller',
  'veg-maratha': 'Best Seller',
  'paneer-butter-masala': 'Best Seller',
  'veg-kolhapuri': 'Best Seller',
  'dal-tadka': 'Best Seller',
  'butter-garlic-naan': 'Best Seller',
  'veg-triple-schezwan-fried-rice': 'Best Seller',
  'mango-mastani': 'Best Seller',

  // Must Try
  'lemon-coriander-soup': 'Must Try',
  'cheese-corn-balls': 'Must Try',
  'paneer-honey-chilli': 'Must Try',
  'paneer-malai-kabab': 'Must Try',
  'rassa-patwadi': 'Must Try',
  'paneer-angara': 'Must Try',
  'kaju-curry': 'Must Try',
  'nargis-kofta': 'Must Try',
  'dum-biryani': 'Must Try',
  'butter-cheese-garlic-naan': 'Must Try',
  'burnt-garlic-fried-rice': 'Must Try',
  'paneer-shashlik-sizzler': 'Must Try',
  'fusilli-alfredo-pasta': 'Must Try',
  'sitafal-rabdi': 'Must Try',
  'mint-mojito': 'Must Try',
};
