import { getDishImagePath } from './images';

export type CategoryId =
  | 'soups'
  | 'khane-ke-saath'
  | 'snacking-time'
  | 'chinese-starters'
  | 'tandoori-starters'
  | 'maharashtrian-special'
  | 'paneer-dishes'
  | 'indian-main-course'
  | 'indian-rice-dal'
  | 'indian-breads'
  | 'chinese-main-course'
  | 'sizzlers'
  | 'pasta-sandwiches'
  | 'beverages'
  | 'desserts';

export interface MenuItem {
  slug: string;
  name: string;
  description: string;
  price?: number;
  halfFull?: {
    halfLabel?: string;
    half: number;
    fullLabel?: string;
    full: number;
  };
  subgroup?: string;
  image: string;
}

export interface MenuCategory {
  id: CategoryId;
  title: string;
  shortTitle: string;
  eyebrow: string;
  subtitle: string;
  featuredSlugs: string[];
  items: MenuItem[];
}

function item(
  slug: string,
  name: string,
  description: string,
  price: number,
  subgroup?: string
): MenuItem {
  return {
    slug,
    name,
    description,
    price,
    subgroup,
    image: getDishImagePath(slug),
  };
}

function variantItem(
  slug: string,
  name: string,
  description: string,
  half: number,
  full: number,
  halfLabel = 'Half',
  fullLabel = 'Full',
  subgroup?: string
): MenuItem {
  return {
    slug,
    name,
    description,
    halfFull: { half, full, halfLabel, fullLabel },
    subgroup,
    image: getDishImagePath(slug),
  };
}

export const menuCategories: MenuCategory[] = [
  {
    id: 'soups',
    title: 'Soups',
    shortTitle: 'Soups',
    eyebrow: 'Warm Beginnings',
    subtitle: 'Freshly simmered vegetarian broths served piping hot.',
    featuredSlugs: ['manchow-soup', 'tomato-soup', 'lemon-coriander-soup'],
    items: [
      item('manchow-soup', 'Manchow', 'Spicy garlic soy broth with crispy noodles.', 130),
      item('tomato-soup', 'Tomato', 'Creamy slow-roasted tomato soup with herb croutons.', 130),
      item('veg-hot-and-sour', 'Veg Hot & Sour', 'Tangy peppery broth loaded with fresh vegetables.', 140),
      item('veg-clear-soup', 'Veg Clear', 'Light clear vegetable broth with ginger notes.', 130),
      item('veg-sweet-corn', 'Veg Sweet Corn', 'Velvety sweet corn soup with garden veggies.', 130),
      item('lemon-coriander-soup', 'Lemon Coriander', 'Zesty clear broth with fresh coriander leaves.', 140),
    ],
  },
  {
    id: 'khane-ke-saath',
    title: 'Khane Ke Saath',
    shortTitle: 'Accompaniments',
    eyebrow: 'Sides & Coolers',
    subtitle: 'Crisp papads, spiced raitas, refreshing lassis and salads.',
    featuredSlugs: ['masala-papad', 'mango-lassi', 'boondi-raita'],
    items: [
      item('roasted-papad', 'Roasted Papad', 'Crisp flame-roasted urad papad served fresh.', 25, 'Papads & Khakara'),
      item('udid-fried-papad', 'Udid Fried Papad', 'Golden fried urad dal papad, crunchy finish.', 30, 'Papads & Khakara'),
      item('nagli-roasted-papad', 'Nagli Roasted Papad', 'Healthy flame-roasted finger millet crisp papad.', 20, 'Papads & Khakara'),
      item('nagli-fried-papad', 'Nagli Fried Papad', 'Lightly fried crunchy nagli papad served warm.', 35, 'Papads & Khakara'),
      item('masala-papad', 'Masala Papad', 'Crisp papad topped with spiced onion tomato.', 40, 'Papads & Khakara'),
      item('sindh-papad', 'Sindh Papad', 'Traditional spiced Sindhi papad roasted to crunch.', 70, 'Papads & Khakara'),
      item('ms-rumal-khakara', 'M/s Rumal Khakara', 'Paper-thin crisp masala khakara with spices.', 180, 'Papads & Khakara'),
      item('cheese-rumali-khakara', 'Cheese Rumali Khakara', 'Crisp rumali khakara topped with grated cheese.', 210, 'Papads & Khakara'),
      item('mix-veg-raita', 'Mix Veg Raita', 'Chilled curd folded with crisp garden vegetables.', 120, 'Raitas & Salads'),
      item('aloo-pudina-raita', 'Aloo Pudina Raita', 'Cool yogurt with diced potato and mint.', 130, 'Raitas & Salads'),
      item('boondi-raita', 'Boondi Raita', 'Creamy spiced curd with crisp gram pearls.', 150, 'Raitas & Salads'),
      item('pineapple-raita', 'Pineapple Raita', 'Sweet juicy pineapple tossed in chilled curd.', 100, 'Raitas & Salads'),
      item('green-salad', 'Green Salad', 'Fresh sliced cucumber, tomato, carrot and lime.', 90, 'Raitas & Salads'),
      item('russian-salad', 'Russian Salad', 'Diced vegetables folded in creamy chilled dressing.', 120, 'Raitas & Salads'),
      variantItem('buttermilk', 'Buttermilk', 'Cooling churned yogurt drink, plain or spiced.', 50, 60, 'Plain', 'Masala', 'Coolers'),
      item('lassi-sweet-salted', 'Lassi (Sweet/Salted)', 'Thick churned yogurt drink served chilled.', 90, 'Coolers'),
      item('mango-lassi', 'Mango Lassi', 'Rich chilled mango pulp blended with curd.', 99, 'Coolers'),
      item('dry-fruit-lassi', 'Dry Fruit Lassi', 'Creamy yogurt lassi topped with roasted nuts.', 110, 'Coolers'),
    ],
  },
  {
    id: 'snacking-time',
    title: 'Snacking Time',
    shortTitle: 'Snacks',
    eyebrow: 'Quick Bites',
    subtitle: 'Golden fries, crispy tikkis and crowd-favourite nibbles.',
    featuredSlugs: ['hara-bhara-kabab', 'cheese-corn-balls', 'peri-peri-french-fries'],
    items: [
      item('finger-chips-salty', 'Finger Chips Salty', 'Classic golden potato fries with sea salt.', 120),
      item('peri-peri-french-fries', 'Peri Peri French Fries', 'Crispy fries dusted in spicy peri peri.', 150),
      item('cheese-loaded-fries', 'Cheese Loaded Fries', 'Crisp fries smothered in warm melted cheese.', 150),
      item('hara-bhara-kabab', 'Hara Bhara Kabab', 'Spinach, peas and potato spiced green patties.', 210),
      item('aloo-corn-tikka', 'Aloo Corn Tikka', 'Crisp spiced potato and sweet corn patties.', 210),
      item('cheese-corn-balls', 'Cheese Corn Balls', 'Golden bites stuffed with molten cheese corn.', 260),
      item('cheese-and-balls', 'Cheese & Balls', 'Rich crisp cheese-filled bites served with dip.', 280),
      item('aloo-pudina-tikka', 'Aloo Pudina Tikka', 'Mint-infused spiced potato cutlets seared crisp.', 210),
      item('mushroom-spinach-tikka', 'Mushroom Spinach Tikka', 'Savory mushroom and spinach spiced crispy tikkas.', 240),
    ],
  },
  {
    id: 'chinese-starters',
    title: 'Chinese Starters',
    shortTitle: 'Chinese Starters',
    eyebrow: 'Wok Tossed',
    subtitle: 'Bold Indo-Chinese small plates tossed fresh over high flame.',
    featuredSlugs: ['paneer-honey-chilli', 'veg-crispy', 'veg-spring-roll'],
    items: [
      item('paneer-satay', 'Paneer Satay', 'Grilled paneer skewers glazed in spiced peanut sauce.', 290),
      item('paneer-honey-chilli', 'Paneer Honey Chilli', 'Crispy paneer tossed in sweet chilli glaze.', 280),
      item('honey-chilli-potato', 'Honey Chilli Potato', 'Crisp potato fingers coated in honey chilli.', 210),
      item('paneer-basil-chilli', 'Paneer Basil Chilli', 'Wok-tossed paneer with fresh basil and garlic.', 270),
      item('soybean-chilli', 'Soybean Chilli', 'Protein-rich soy chunks tossed with fiery peppers.', 190),
      item('paneer-dragon', 'Paneer Dragon', 'Crispy paneer strips in spicy dragon sauce.', 280),
      item('lemon-paneer', 'Lemon Paneer', 'Zesty citrus-glazed paneer with crushed black pepper.', 250),
      item('veg-spring-roll', 'Veg Spring Roll', 'Crispy golden rolls stuffed with spiced veggies.', 230),
      item('thread-paneer', 'Thread Paneer', 'Noodle-wrapped crisp paneer served with hot dip.', 280),
      item('paneer-65', 'Paneer 65', 'Crisp spiced paneer tempered with curry leaves.', 270),
      item('paneer-schezwan', 'Paneer Schezwan', 'Cottage cheese tossed in bold Schezwan sauce.', 270),
      item('paneer-drumstick', 'Paneer Drumstick', 'Crisp spiced paneer sticks served with dip.', 270),
      item('baby-corn-mushroom-chilli', 'Baby Corn Mushroom Chilli', 'Crunchy baby corn and mushrooms in chilli.', 260),
      item('veg-manchurian-dry', 'Veg Manchurian Dry', 'Crisp veggie dumplings in garlic soy sauce.', 220),
      item('veg-crispy', 'Veg Crispy', 'Crunchy assorted vegetables tossed in tangy glaze.', 240),
    ],
  },
  {
    id: 'tandoori-starters',
    title: 'Tandoori Starters',
    shortTitle: 'Tandoor',
    eyebrow: 'Clay Oven Classics',
    subtitle: 'Smoky skewers and tikkas roasted over glowing charcoal.',
    featuredSlugs: ['classic-paneer-tikka', 'paneer-malai-kabab', 'tandoor-khazana-full'],
    items: [
      item('classic-paneer-tikka', 'Classic Paneer Tikka', 'Spiced yoghurt marinated paneer roasted smoky.', 270),
      item('paneer-kandhari-tikka', 'Paneer Kandhari Tikka', 'Mildly spiced creamy paneer with subtle sweetness.', 310),
      item('paneer-pahadi-tikka', 'Paneer Pahadi Tikka', 'Mint, coriander and herb marinated green tikka.', 270),
      item('paneer-banjara-tikka', 'Paneer Banjara Tikka', 'Rustic coarsely spiced paneer charred in tandoor.', 270),
      item('paneer-kalimiri-kabab', 'Paneer Kalimiri Kabab', 'Creamy paneer infused with cracked black pepper.', 280),
      item('paneer-malai-kabab', 'Paneer Malai Kabab', 'Velvety cashew cream paneer grilled gently.', 290),
      item('kathi-roll', 'Kathi Roll', 'Soft paratha rolled with smoky spiced filling.', 280),
      item('tandoor-khazana-full', 'Tandoor Khazana Full', 'Grand assorted platter of house tandoori favourites.', 780),
      item('veg-seekh-kabab', 'Veg Seekh Kabab', 'Spiced minced vegetable skewers roasted crisp.', 260),
      item('veg-cheese-seekh-kabab', 'Veg Cheese Seekh Kabab', 'Cheese-enriched vegetable seekh charred over coals.', 320),
      item('dahi-kabab', 'Dahi Kabab', 'Melt-in-mouth spiced hung curd crisp patties.', 250),
      item('tandoori-aloo', 'Tandoori Aloo', 'Baby potatoes marinated in yoghurt and spices.', 210),
      item('tandoori-gobi', 'Tandoori Gobi', 'Spiced cauliflower florets roasted in clay oven.', 210),
      item('tandoori-mushroom', 'Tandoori Mushroom', 'Juicy button mushrooms seared with tandoori masala.', 250),
      item('tandoori-baby-corn', 'Tandoori Baby Corn', 'Tender baby corn glazed with smoky spices.', 250),
      item('stuffed-aloo', 'Stuffed Aloo', 'Potatoes filled with spiced paneer and nuts.', 290),
    ],
  },
  {
    id: 'maharashtrian-special',
    title: 'Maharashtrian Special',
    shortTitle: 'Maharashtrian',
    eyebrow: 'Regional Heritage',
    subtitle: 'Authentic rustic flavours inspired by Maharashtra’s kitchens.',
    featuredSlugs: ['shewga-handi', 'veg-maratha', 'rassa-patwadi'],
    items: [
      item('shewga-handi', 'Shewga Handi', 'Drumsticks simmered in rustic spiced Maharashtrian gravy.', 299),
      item('veg-maratha', 'Veg Maratha', 'Crisp veggie koftas in fiery red gravy.', 250),
      item('shev-bhaji', 'Shev Bhaji', 'Thick gram noodles in aromatic spiced curry.', 200),
      item('shev-bhaji-black', 'Shev Bhaji Black', 'Kala masala roasted coconut gravy with shev.', 230),
      item('rassa-patwadi', 'Rassa Patwadi', 'Steamed gram flour cakes in spicy rassa.', 230),
      item('pitla', 'Pitla', 'Warm spiced besan curry, rustic comfort classic.', 210),
      item('kadi-pakoda', 'Kadi Pakoda', 'Tangy yoghurt curry with soft gram fritters.', 240),
      item('thecha', 'Thecha', 'Hand-pounded green chilli, garlic and peanut relish.', 90),
      item('lasooni-methi', 'Lasooni Methi', 'Fresh fenugreek greens sautéed with golden garlic.', 210),
      item('papad-chura', 'Papad Chura', 'Crushed roasted papad tossed with onion spices.', 110),
      item('bhendi-masala-fry', 'Bhendi Masala/Fry', 'Tender okra cooked spiced masala or crispy.', 220),
      item('baingan-masala', 'Baingan Masala', 'Baby brinjals simmered in peanut coconut gravy.', 220),
      item('baingan-bharta', 'Baingan Bharta', 'Smoky flame-roasted eggplant mashed with spices.', 250),
    ],
  },
  {
    id: 'paneer-dishes',
    title: 'Paneer Dishes',
    shortTitle: 'Paneer',
    eyebrow: 'Rich Gravies',
    subtitle: 'Soft cottage cheese simmered in royal aromatic sauces.',
    featuredSlugs: ['paneer-tikka-masala', 'paneer-butter-masala', 'paneer-angara'],
    items: [
      item('paneer-masala', 'Paneer Masala', 'Soft paneer simmered in classic onion gravy.', 260),
      item('paneer-butter-masala', 'Paneer Butter Masala', 'Silky buttered tomato gravy with tender paneer.', 280),
      item('paneer-musallam', 'Paneer Musallam', 'Rich spiced royal gravy with stuffed paneer.', 360),
      item('paneer-tikka-masala', 'Paneer Tikka Masala', 'Charred tikka cubes in creamy spiced gravy.', 290),
      item('paneer-handi', 'Paneer Handi', 'Aromatic clay-pot paneer in spiced brown gravy.', 280),
      item('paneer-kadhai', 'Paneer Kadhai', 'Paneer tossed with peppers and crushed coriander.', 270),
      item('paneer-kolhapuri', 'Paneer Kolhapuri', 'Fiery Kolhapuri masala cooked with fresh paneer.', 270),
      item('paneer-lababdar', 'Paneer Lababdar', 'Creamy grated-paneer rich tomato cashew sauce.', 270),
      item('paneer-lachhedar', 'Paneer Lachhedar', 'Julienne paneer layered in spiced velvety gravy.', 299),
      item('paneer-pasanda', 'Paneer Pasanda', 'Stuffed paneer triangles in royal saffron gravy.', 320),
      item('paneer-angara', 'Paneer Angara', 'Smoky charcoal-scented spicy red paneer curry.', 320),
      item('paneer-rajwadi', 'Paneer Rajwadi', 'Regal nut-based gravy with fragrant whole spices.', 320),
      item('paneer-finger-masala', 'Paneer Finger Masala', 'Golden paneer fingers tossed in rich masala.', 330),
      item('cheese-angoori', 'Cheese Angoori', 'Delicate cheese balls in creamy mild gravy.', 350),
      item('paneer-shahi-kofta', 'Paneer Shahi Kofta', 'Soft paneer dumplings in rich cashew cream.', 350),
      item('shahi-paneer', 'Shahi Paneer', 'Mild royal cardamom cream gravy with paneer.', 290),
      item('paneer-mumtaz', 'Paneer Mumtaz', 'Rich aromatic gravy topped with grated cheese.', 320),
      item('paneer-mushroom', 'Paneer Mushroom', 'Button mushrooms and paneer in spiced masala.', 290),
      item('paneer-lahori', 'Paneer Lahori', 'Bold tomato ginger gravy finished with cream.', 340),
      item('paneer-lazeez', 'Paneer Lazeez', 'Fragrant spiced gravy with rich creamy body.', 270),
      item('paneer-do-pyaza', 'Paneer Do Pyaza', 'Paneer cooked with double spiced crunchy onions.', 270),
      item('paneer-pepper', 'Paneer Pepper', 'Savory black pepper spiced gravy with paneer.', 280),
      item('palak-paneer', 'Palak Paneer', 'Tender paneer nestled in smooth spinach gravy.', 260),
      item('muttar-paneer', 'Muttar Paneer', 'Green peas and paneer in tomato masala.', 260),
      item('mushroom-masala', 'Mushroom Masala', 'Juicy mushrooms cooked in thick onion gravy.', 260),
      item('kaju-masala', 'Kaju Masala', 'Roasted whole cashews in spiced rich masala.', 290),
      item('kaju-curry', 'Kaju Curry', 'Whole cashews simmered in velvety golden gravy.', 320),
    ],
  },
  {
    id: 'indian-main-course',
    title: 'Indian Main Course',
    shortTitle: 'Main Course',
    eyebrow: 'Hearty Curries',
    subtitle: 'Comforting vegetable classics slow-cooked with whole spices.',
    featuredSlugs: ['veg-kolhapuri', 'nargis-kofta', 'methi-matar-malai'],
    items: [
      item('mix-veg', 'Mix Veg', 'Seasonal garden vegetables cooked in mild masala.', 210),
      item('veg-handi', 'Veg Handi', 'Assorted veggies simmered in creamy handi gravy.', 250),
      item('veg-kadhai', 'Veg Kadhai', 'Vegetables tossed with peppers and kadhai spice.', 250),
      item('veg-kolhapuri', 'Veg Kolhapuri', 'Spicy Kolhapuri red masala with mixed veggies.', 230),
      item('veg-tawa', 'Veg Tawa', 'Griddle-seared vegetables in tangy spiced masala.', 280),
      item('veg-diwani-handi', 'Veg Diwani Handi', 'Garden veggies in rich spinach cashew curry.', 270),
      item('aloo-mutter', 'Aloo Mutter', 'Homestyle potatoes and peas in tomato gravy.', 210),
      item('navratna-korma', 'Navratna Korma', 'Nine-gem sweet creamy curry with dry fruits.', 250),
      item('veg-lahori', 'Veg Lahori', 'Aromatic spiced vegetables with bold ginger finish.', 250),
      item('veg-jaipuri', 'Veg Jaipuri', 'Rajasthani style veggies with crisp papad crunch.', 250),
      item('veg-patiala', 'Veg Patiala', 'Spiced veggie rolls in creamy yellow gravy.', 270),
      item('veg-kofta-curry', 'Veg Kofta Curry', 'Golden veggie dumplings in rich onion gravy.', 250),
      item('methi-matar-malai', 'Methi Matar Malai', 'Fenugreek leaves and peas in gentle cream.', 280),
      item('lasooni-palak', 'Lasooni Palak', 'Smooth spinach puree tempered with crisp garlic.', 230),
      item('mushroom-matar', 'Mushroom Matar', 'Mushrooms and green peas in spiced gravy.', 250),
      item('veg-kheema-masala', 'Veg Kheema Masala', 'Finely minced spiced vegetables in rich masala.', 240),
      item('veg-angara', 'Veg Angara', 'Smoky charcoal-flavoured spicy mixed vegetable curry.', 299),
      item('veg-hyderabadi', 'Veg Hyderabadi', 'Vibrant mint-spinach spiced Hyderabadi vegetable curry.', 230),
      item('nargis-kofta', 'Nargis Kofta', 'Stuffed golden koftas in fragrant royal gravy.', 299),
      item('veg-toofani', 'Veg Toofani', 'Fiery chef-spiced mixed vegetables for spice lovers.', 290),
      item('dudh-shev-bhaji', 'Dudh Shev Bhaji', 'Traditional milk-simmered shev curry with mild spice.', 220),
    ],
  },
  {
    id: 'indian-rice-dal',
    title: 'Indian Rice & Dal',
    shortTitle: 'Rice & Dal',
    eyebrow: 'Fragrant Grains',
    subtitle: 'Long-grain basmati biryanis, pulaos and comforting dals.',
    featuredSlugs: ['pavitram-special-biryani', 'dum-biryani', 'dal-tadka'],
    items: [
      item('masala-rice', 'Masala Rice', 'Spiced basmati rice tossed with garden vegetables.', 180, 'Rice & Pulao'),
      variantItem('steam-rice', 'Steam Rice', 'Fluffy steamed long-grain white basmati rice.', 80, 120, 'Half', 'Full', 'Rice & Pulao'),
      variantItem('jeera-rice', 'Jeera Rice', 'Basmati rice tempered with toasted cumin seeds.', 90, 150, 'Half', 'Full', 'Rice & Pulao'),
      item('veg-pulav', 'Veg Pulav', 'Fragrant rice cooked with colourful seasonal vegetables.', 180, 'Rice & Pulao'),
      item('paneer-pulav', 'Paneer Pulav', 'Mildly spiced basmati with soft paneer cubes.', 200, 'Rice & Pulao'),
      item('green-peas-pulav', 'Green Peas Pulav', 'Aromatic rice tossed with sweet green peas.', 180, 'Rice & Pulao'),
      item('kashmiri-pulav', 'Kashmiri Pulav', 'Sweet saffron rice garnished with dry fruits.', 240, 'Rice & Pulao'),
      item('navratna-pulav', 'Navratna Pulav', 'Festive basmati layered with veggies and nuts.', 250, 'Rice & Pulao'),
      item('curd-rice', 'Curd Rice', 'Soothing tempered yoghurt rice with mustard seeds.', 180, 'Rice & Pulao'),
      item('veg-biryani', 'Veg Biryani', 'Fragrant layered basmati with spiced garden vegetables.', 270, 'Biryani'),
      item('dum-biryani', 'Dum Biryani', 'Slow-sealed aromatic pot biryani with saffron.', 299, 'Biryani'),
      item('paneer-tikka-biryani', 'Paneer Tikka Biryani', 'Smoky paneer tikka layered in spiced rice.', 320, 'Biryani'),
      item('veg-hyderabadi-biryani', 'Veg Hyderabadi Biryani', 'Mint-spiced spicy layered Hyderabadi vegetable biryani.', 270, 'Biryani'),
      item('paneer-hyderabadi-biryani', 'Paneer Hyderabadi Biryani', 'Spicy Hyderabadi biryani crowned with soft paneer.', 299, 'Biryani'),
      item('mushroom-biryani', 'Mushroom Biryani', 'Earthy mushrooms layered with fragrant saffron rice.', 270, 'Biryani'),
      item('pavitram-special-biryani', 'Pavitram Special Biryani', 'Signature layered biryani with nuts and spices.', 350, 'Biryani'),
      item('dal-khichda', 'Dal Khichda', 'Wholesome spiced lentil and rice comfort bowl.', 180, 'Dal & Khichda'),
      item('butter-dal-khichda', 'Butter Dal Khichda', 'Silky khichda finished with generous melted butter.', 190, 'Dal & Khichda'),
      item('dal-tadka', 'Dal Tadka', 'Yellow lentils topped with sizzling garlic tadka.', 150, 'Dal & Khichda'),
      item('dal-fry', 'Dal Fry', 'Homestyle lentils simmered with onion tomato masala.', 140, 'Dal & Khichda'),
    ],
  },
  {
    id: 'indian-breads',
    title: 'Indian Breads',
    shortTitle: 'Breads',
    eyebrow: 'Fresh from the Tandoor',
    subtitle: 'Hand-rolled rotis, bhakris, parathas and blistered naans.',
    featuredSlugs: ['butter-garlic-naan', 'jawari-bajra-bhakri', 'paneer-cheese-paratha'],
    items: [
      item('roti', 'Roti', 'Fresh whole-wheat flatbread baked in clay tandoor.', 20),
      item('butter-roti', 'Butter Roti', 'Warm tandoori roti brushed with melted butter.', 25),
      item('naan', 'Naan', 'Soft blistered refined-flour bread from the tandoor.', 50),
      item('butter-naan', 'Butter Naan', 'Fluffy tandoor naan glazed with fresh butter.', 60),
      item('jawari-bajra-bhakri', 'Jawari/Bajra Bhakri', 'Traditional rustic millet flatbread hand-patted fresh.', 30),
      item('butter-bhakri', 'Butter Bhakri', 'Warm rustic millet bhakri finished with butter.', 35),
      item('butter-garlic-naan', 'Butter Garlic Naan', 'Naan topped with roasted garlic and butter.', 70),
      item('laccha-paratha', 'Laccha Paratha', 'Crispy multi-layered flaky whole-wheat flatbread.', 40),
      item('chapati', 'Chapati', 'Soft everyday whole-wheat griddle flatbread.', 20),
      item('butter-chapati', 'Butter Chapati', 'Soft griddle chapati brushed with warm butter.', 25),
      item('aloo-paratha', 'Aloo Paratha', 'Whole-wheat flatbread stuffed with spiced potato.', 80),
      item('methi-paratha', 'Methi Paratha', 'Flavourful flatbread kneaded with fresh fenugreek leaves.', 80),
      item('gobi-paratha', 'Gobi Paratha', 'Paratha filled with spiced grated cauliflower.', 80),
      item('stuffed-paratha', 'Stuffed Paratha', 'Flaky paratha packed with mixed spiced vegetables.', 80),
      item('paneer-paratha', 'Paneer Paratha', 'Warm flatbread stuffed with spiced cottage cheese.', 120),
      item('paneer-cheese-paratha', 'Paneer Cheese Paratha', 'Indulgent paratha filled with paneer and cheese.', 130),
      item('butter-cheese-garlic-naan', 'Butter Cheese Garlic Naan', 'Garlic naan stuffed generously with melted cheese.', 120),
    ],
  },
  {
    id: 'chinese-main-course',
    title: 'Chinese Main Course',
    shortTitle: 'Chinese Mains',
    eyebrow: 'Wok Classics',
    subtitle: 'Smoky fried rice and slurpy noodles tossed to order.',
    featuredSlugs: ['veg-triple-schezwan-fried-rice', 'burnt-garlic-fried-rice', 'veg-hakka-noodles'],
    items: [
      item('veg-fried-rice', 'Veg Fried Rice', 'Wok-tossed basmati rice with crisp vegetables.', 200),
      item('veg-schezwan-rice', 'Veg Schezwan Rice', 'Fiery red Schezwan tossed vegetable fried rice.', 210),
      item('veg-triple-schezwan-fried-rice', 'Veg Triple Schezwan Fried Rice', 'Rice, crispy noodles and spicy Manchurian gravy.', 270),
      item('veg-singapore-rice', 'Veg Singapore Rice', 'Fragrant curry-spiced fried rice with veggies.', 230),
      item('veg-hong-kong-rice', 'Veg Hong Kong Rice', 'Savory soy-garlic fried rice with crunchy cashews.', 230),
      item('veg-wonton-rice', 'Veg Wonton Rice', 'Wok-tossed rice served with crispy fried wontons.', 240),
      item('burnt-garlic-fried-rice', 'Burnt Garlic Fried Rice', 'Aromatic rice infused with golden toasted garlic.', 230),
      item('chilli-garlic-fried-rice', 'Chilli Garlic Fried Rice', 'Bold garlic and red chilli fried rice.', 220),
      item('veg-hakka-noodles', 'Veg Hakka Noodles', 'Classic stir-fried noodles with crunchy vegetables.', 190),
      item('veg-schezwan-noodles', 'Veg Schezwan Noodles', 'Spicy Schezwan tossed noodles with fresh peppers.', 210),
      item('singapore-noodles', 'Singapore Noodles', 'Tangy curry-seasoned noodles with crisp veggies.', 220),
      item('hong-kong-noodles', 'Hong Kong Noodles', 'Bold soy-spiced noodles with toasted sesame hints.', 220),
    ],
  },
  {
    id: 'sizzlers',
    title: 'Sizzlers',
    shortTitle: 'Sizzlers',
    eyebrow: 'Sizzling Hot Plates',
    subtitle: 'Dramatic cast-iron platters bursting with aroma and flavour.',
    featuredSlugs: ['paneer-shashlik-sizzler', 'paneer-tikka-sizzler', 'veg-sizzler'],
    items: [
      item('paneer-sizzler', 'Paneer', 'Grilled paneer with rice, fries and sauce.', 499),
      item('paneer-tikka-sizzler', 'Paneer Tikka', 'Smoky tikka platter with herbed veggies.', 499),
      item('veg-sizzler', 'Veg', 'Loaded veggie cutlet sizzling with golden fries.', 499),
      item('solo-butter-chinese-sizzler', 'Solo Butter Chinese', 'Buttery noodles, Manchurian and fiery Schezwan sauce.', 499),
      item('paneer-shashlik-sizzler', 'Paneer Shashlik', 'Skewered paneer peppers glazed in tangy sauce.', 499),
    ],
  },
  {
    id: 'pasta-sandwiches',
    title: 'Pasta & Sandwiches',
    shortTitle: 'Pasta & More',
    eyebrow: 'Café Favourites',
    subtitle: 'Creamy Italian pastas and crisp toasted club sandwiches.',
    featuredSlugs: ['fusilli-alfredo-pasta', 'spaghetti-pasta', 'veg-club-sandwich'],
    items: [
      item('fusilli-alfredo-pasta', 'Fusilli Alfredo Pasta', 'Creamy parmesan white sauce with herb fusilli.', 320),
      item('spaghetti-pasta', 'Spaghetti Pasta', 'Classic saucy spaghetti finished with fresh herbs.', 310),
      item('veg-sandwich', 'Veg Sandwich', 'Fresh garden veggies layered with mint chutney.', 90),
      item('veg-cheese-sandwich', 'Veg Cheese Sandwich', 'Crisp veggie sandwich packed with melted cheese.', 120),
      item('veg-club-sandwich', 'Veg Club Sandwich', 'Triple-decker toasted sandwich with cheese and fries.', 180),
    ],
  },
  {
    id: 'beverages',
    title: 'Beverages, Shakes & Mocktails',
    shortTitle: 'Beverages',
    eyebrow: 'Sips & Refreshers',
    subtitle: 'Steaming teas, coffees, thick milkshakes and chilled mocktails.',
    featuredSlugs: ['cold-coffee', 'chocolate-shake', 'mint-mojito'],
    items: [
      item('masala-tea', 'Masala Tea', 'Brewed Assam tea with aromatic Indian spices.', 30, 'Hot & Cold Beverages'),
      item('lemon-tea', 'Lemon Tea', 'Refreshing light tea infused with fresh lemon.', 25, 'Hot & Cold Beverages'),
      item('black-tea', 'Black Tea', 'Pure brisk brewed tea served steaming hot.', 25, 'Hot & Cold Beverages'),
      item('hot-coffee', 'Hot Coffee', 'Frothy rich milk coffee served piping hot.', 40, 'Hot & Cold Beverages'),
      item('cold-coffee', 'Cold Coffee', 'Chilled creamy blended coffee topped with foam.', 80, 'Hot & Cold Beverages'),
      item('black-coffee', 'Black Coffee', 'Bold freshly brewed aromatic black coffee.', 60, 'Hot & Cold Beverages'),
      item('strawberry-shake', 'Strawberry', 'Thick creamy milkshake with sweet strawberry flavour.', 160, 'Shakes'),
      item('butterscotch-shake', 'Butterscotch', 'Rich chilled shake with crunchy butterscotch notes.', 170, 'Shakes'),
      item('vanilla-shake', 'Vanilla', 'Smooth classic Madagascar vanilla thick milkshake.', 160, 'Shakes'),
      item('chocolate-shake', 'Chocolate', 'Decadent velvety chilled chocolate thick milkshake.', 180, 'Shakes'),
      item('blue-lagoon', 'Blue Lagoon', 'Crisp sparkling citrus cooler with blue curacao.', 130, 'Mocktails'),
      item('mint-mojito', 'Mint Mojito', 'Chilled fresh mint, lime and sparkling soda.', 130, 'Mocktails'),
      item('orange-bloo-sam', 'Orange Bloo Sam', 'Vibrant tangy orange mocktail over crushed ice.', 130, 'Mocktails'),
    ],
  },
  {
    id: 'desserts',
    title: 'Desserts',
    shortTitle: 'Desserts',
    eyebrow: 'Sweet Endings',
    subtitle: 'Warm indulgences and chilled seasonal Indian treats.',
    featuredSlugs: ['sizzling-brownie', 'mango-mastani', 'sitafal-rabdi'],
    items: [
      item('gulab-jamun-3-pcs', 'Gulab Jamun (3 pcs)', 'Warm soft milk dumplings in cardamom syrup.', 75),
      item('gulab-jamun-with-ice-cream', 'Gulab Jamun with Ice Cream', 'Hot syrup dumplings paired with vanilla scoop.', 99),
      item('sitafal-rabdi', 'Sitafal Rabdi', 'Rich thickened milk dessert with custard apple.', 120),
      item('mango-rabdi', 'Mango Rabdi', 'Creamy chilled saffron rabdi blended with mango.', 126),
      item('sizzling-brownie', 'Sizzling Brownie', 'Warm fudge brownie topped with melted chocolate.', 180),
      item('mango-mastani', 'Mango Mastani', 'Thick mango shake crowned with ice cream.', 170),
    ],
  },
];

export const chefsRecommendations: {
  slug: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
}[] = [
  {
    slug: 'pavitram-special-biryani',
    name: 'Pavitram Special Biryani',
    category: 'Indian Rice & Dal',
    price: 350,
    description: 'Signature layered saffron biryani with fragrant spices and roasted nuts.',
    image: getDishImagePath('pavitram-special-biryani'),
  },
  {
    slug: 'shewga-handi',
    name: 'Shewga Handi',
    category: 'Maharashtrian Special',
    price: 299,
    description: 'Tender drumsticks simmered in rustic spiced Maharashtrian handi gravy.',
    image: getDishImagePath('shewga-handi'),
  },
  {
    slug: 'paneer-tikka-masala',
    name: 'Paneer Tikka Masala',
    category: 'Paneer Dishes',
    price: 290,
    description: 'Smoky clay-oven paneer simmered in velvety spiced tomato gravy.',
    image: getDishImagePath('paneer-tikka-masala'),
  },
  {
    slug: 'sizzling-brownie',
    name: 'Sizzling Brownie',
    category: 'Desserts',
    price: 180,
    description: 'Warm chocolate fudge brownie served sizzling with rich sauce.',
    image: getDishImagePath('sizzling-brownie'),
  },
];
