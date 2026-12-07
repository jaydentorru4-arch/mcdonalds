export type MenuCategory =
  | 'burgers-wraps'
  | 'chicken-sides'
  | 'drinks-desserts'
  | 'breakfast'
  | 'happy-meal';

export type AvailabilityType = 'Permanent' | 'Limited-Time' | 'Until 11:00am';

export type DietaryTag = 'Vegetarian' | 'Vegan';

export type IllustrationKind =
  | 'beef-classic'
  | 'double-beef'
  | 'chicken-burger'
  | 'fish-burger'
  | 'plant-burger'
  | 'wrap'
  | 'nuggets'
  | 'selects'
  | 'fries'
  | 'dippers'
  | 'salad-fruit'
  | 'dips'
  | 'cold-drink'
  | 'milkshake'
  | 'mccafe'
  | 'mcflurry'
  | 'dessert-pie'
  | 'mcmuffin'
  | 'hashbrown'
  | 'happy-meal';

export interface NutritionInfo {
  energyKcal: number;
  fatG: number;
  saturatesG: number;
  carbsG: number;
  sugarsG: number;
  proteinG: number;
  saltG: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  subCategory: string;
  description: string;
  price: string;
  calories: number;
  availability: AvailabilityType;
  dietary: DietaryTag[];
  isSaverMenu?: boolean;
  isWrapOfTheDay?: boolean;
  wrapDay?: string;
  mealOption?: string;
  allergens: string[];
  nutrition: NutritionInfo;
  image?: string;
  imagePair?: [string, string];
  illustration: IllustrationKind;
  featured?: boolean;
}

export const HERO_IMAGE = 'https://s7d1.scene7.com/is/image/mcdonalds/saver-bundle-pbfull%3A1-column-desktop?resmode=sharp2';
export const HERO_SLIDE_BIG_MAC_IMAGE = 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-big-mac-april-promo%3Anutrition-calculator-tile?dpr=off&hei=822&wid=822';
export const HERO_SLIDE_MCCRISP_IMAGE = 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-mccrispy-4%3Anutrition-calculator-tile';
export const HERO_SLIDE_MCFLURRY_IMAGE = 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-OreoMcFlurry-832%3Anutrition-calculator-tile?dpr=off&hei=822&wid=822';
export const HERO_SLIDE_BREAKFAST_IMAGE = 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-Sausage-Egg-McMuffin-2%3Aproduct-header-mobile?dpr=off&hei=478&wid=829';
export const BURGER_SPOTLIGHT_IMAGE = 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-big-mac-april-promo%3Anutrition-calculator-tile?dpr=off&hei=822&wid=822';
export const CHICKEN_SPOTLIGHT_IMAGE = 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-mccrispy-4%3Anutrition-calculator-tile';
export const FRIES_SIDES_IMAGE = 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202002_8932_MediumFries_1564x1564-1%3Anutrition-calculator-tile?fmt=png-alpha&resmode=sharp2';
export const DRINKS_DESSERTS_IMAGE = 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-OreoMcFlurry-832%3Anutrition-calculator-tile?dpr=off&hei=822&wid=822';
export const BREAKFAST_SOURCING_IMAGE = 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-Sausage-Egg-McMuffin-2%3Aproduct-header-mobile?dpr=off&hei=478&wid=829';

export const MENU_ITEMS: MenuItem[] = [
  // =========================================================================
  // BURGERS & WRAPS — BEEF CLASSICS
  // =========================================================================
  {
    id: 'big-mac',
    name: 'Big Mac®',
    category: 'burgers-wraps',
    subCategory: 'Beef Classics',
    description:
      'Two 100% British and Irish beef patties, signature Big Mac sauce, melting cheddar cheese, crisp shredded lettuce, chopped onions and pickles in a three-part sesame seed bun.',
    price: '~£5.19',
    calories: 493,
    availability: 'Permanent',
    dietary: [],
    mealOption: 'Medium Meal ~£7.09 · Large Meal ~£7.89',
    allergens: ['Wheat', 'Milk', 'Egg', 'Sesame', 'Mustard'],
    nutrition: { energyKcal: 493, fatG: 24, saturatesG: 9.2, carbsG: 43, sugarsG: 8.5, proteinG: 26, saltG: 2.2 },
    image: BURGER_SPOTLIGHT_IMAGE,
    illustration: 'double-beef',
    featured: true,
  },
  {
    id: 'quarter-pounder-cheese',
    name: 'Quarter Pounder™ with Cheese',
    category: 'burgers-wraps',
    subCategory: 'Beef Classics',
    description:
      'A juicy quarter pound 100% British and Irish beef patty topped with two slices of cheddar cheese, fresh onions, tangy pickles, mustard and tomato ketchup in a toasted sesame bun.',
    price: '~£5.19',
    calories: 518,
    availability: 'Permanent',
    dietary: [],
    mealOption: 'Medium Meal ~£7.09 · Large Meal ~£7.89',
    allergens: ['Wheat', 'Milk', 'Sesame', 'Mustard'],
    nutrition: { energyKcal: 518, fatG: 27, saturatesG: 13, carbsG: 37, sugarsG: 9.1, proteinG: 31, saltG: 2.5 },
    illustration: 'beef-classic',
  },
  {
    id: 'double-quarter-pounder-cheese',
    name: 'Double Quarter Pounder™ with Cheese',
    category: 'burgers-wraps',
    subCategory: 'Beef Classics',
    description:
      'Two 100% British and Irish beef patties layered with two slices of cheddar cheese, slivered onions, pickles, mustard and ketchup on a warm sesame seed bun.',
    price: '~£6.29',
    calories: 750,
    availability: 'Permanent',
    dietary: [],
    mealOption: 'Medium Meal ~£8.19 · Large Meal ~£8.99',
    allergens: ['Wheat', 'Milk', 'Sesame', 'Mustard'],
    nutrition: { energyKcal: 750, fatG: 42, saturatesG: 20, carbsG: 38, sugarsG: 9.4, proteinG: 53, saltG: 3.3 },
    illustration: 'double-beef',
  },
  {
    id: 'double-cheeseburger',
    name: 'Double Cheeseburger',
    category: 'burgers-wraps',
    subCategory: 'Beef Classics',
    description:
      'Two 100% British and Irish beef patties with two slices of cheddar cheese, chopped onions, pickles, mustard and tomato ketchup in a classic toasted bun.',
    price: '~£2.49',
    calories: 444,
    availability: 'Permanent',
    dietary: [],
    isSaverMenu: true,
    mealOption: 'Saver Menu favourite · Available standalone',
    allergens: ['Wheat', 'Milk', 'Mustard'],
    nutrition: { energyKcal: 444, fatG: 23, saturatesG: 12, carbsG: 32, sugarsG: 7.4, proteinG: 26, saltG: 2.3 },
    illustration: 'double-beef',
  },
  {
    id: 'triple-cheeseburger',
    name: 'Triple Cheeseburger',
    category: 'burgers-wraps',
    subCategory: 'Beef Classics',
    description:
      'Three seared 100% British and Irish beef patties stacked with two slices of cheddar cheese, pickles, onions, mustard and ketchup.',
    price: '~£2.99',
    calories: 579,
    availability: 'Permanent',
    dietary: [],
    isSaverMenu: true,
    mealOption: 'Saver Menu favourite · Available standalone',
    allergens: ['Wheat', 'Milk', 'Mustard'],
    nutrition: { energyKcal: 579, fatG: 32, saturatesG: 16, carbsG: 33, sugarsG: 7.5, proteinG: 38, saltG: 2.8 },
    illustration: 'double-beef',
  },
  {
    id: 'bacon-double-cheeseburger',
    name: 'Bacon Double Cheeseburger',
    category: 'burgers-wraps',
    subCategory: 'Beef Classics',
    description:
      'Two 100% British and Irish beef patties paired with smoky bacon strips, melted cheddar cheese, onions, pickles, mustard and ketchup.',
    price: '~£2.49',
    calories: 472,
    availability: 'Permanent',
    dietary: [],
    isSaverMenu: true,
    mealOption: 'Saver Menu item',
    allergens: ['Wheat', 'Milk', 'Mustard'],
    nutrition: { energyKcal: 472, fatG: 25, saturatesG: 12, carbsG: 33, sugarsG: 7.5, proteinG: 29, saltG: 2.6 },
    illustration: 'double-beef',
  },
  {
    id: 'cheeseburger',
    name: 'Cheeseburger',
    category: 'burgers-wraps',
    subCategory: 'Beef Classics',
    description:
      'A classic 100% British and Irish beef patty topped with a slice of cheddar cheese, onions, pickles, mustard and tomato ketchup in a soft bun.',
    price: 'From £1.39',
    calories: 298,
    availability: 'Permanent',
    dietary: [],
    isSaverMenu: true,
    mealOption: 'Saver Menu · Also available in Happy Meal®',
    allergens: ['Wheat', 'Milk', 'Mustard'],
    nutrition: { energyKcal: 298, fatG: 12, saturatesG: 5.9, carbsG: 31, sugarsG: 7.0, proteinG: 16, saltG: 1.6 },
    illustration: 'beef-classic',
  },
  {
    id: 'hamburger',
    name: 'Hamburger',
    category: 'burgers-wraps',
    subCategory: 'Beef Classics',
    description:
      'A seared 100% British and Irish beef patty with chopped onions, tangy pickle, mustard and tomato ketchup inside a toasted bun.',
    price: 'From £1.19',
    calories: 250,
    availability: 'Permanent',
    dietary: [],
    isSaverMenu: true,
    mealOption: 'Saver Menu entry item · Also in Happy Meal®',
    allergens: ['Wheat', 'Mustard'],
    nutrition: { energyKcal: 250, fatG: 8.3, saturatesG: 3.3, carbsG: 30, sugarsG: 6.5, proteinG: 13, saltG: 1.2 },
    illustration: 'beef-classic',
  },

  // =========================================================================
  // BURGERS & WRAPS — CHICKEN, FISH & PLANT-BASED
  // =========================================================================
  {
    id: 'mccrispy',
    name: 'McCrispy®',
    category: 'burgers-wraps',
    subCategory: 'Chicken & Fish',
    description:
      '100% chicken breast fillet in a crunchy, savoury coating with classic black pepper mayo and crisp shredded lettuce served on an artisan glazed sourdough-style bun.',
    price: '~£6.19',
    calories: 484,
    availability: 'Permanent',
    dietary: [],
    mealOption: 'Medium Meal ~£7.99 · Large Meal ~£8.79',
    allergens: ['Wheat', 'Egg', 'Mustard', 'Soya'],
    nutrition: { energyKcal: 484, fatG: 20, saturatesG: 2.7, carbsG: 50, sugarsG: 4.8, proteinG: 26, saltG: 2.0 },
    image: CHICKEN_SPOTLIGHT_IMAGE,
    illustration: 'chicken-burger',
    featured: true,
  },
  {
    id: 'mcspicy',
    name: 'McSpicy®',
    category: 'burgers-wraps',
    subCategory: 'Chicken & Fish',
    description:
      'A fiery, spiced crispy chicken breast fillet topped with cool classic sandwich sauce and crunchy iceberg lettuce in a toasted sesame seed bun.',
    price: '~£5.89',
    calories: 481,
    availability: 'Permanent',
    dietary: [],
    mealOption: 'Medium Meal ~£7.69 · Large Meal ~£8.49',
    allergens: ['Wheat', 'Egg', 'Sesame', 'Mustard'],
    nutrition: { energyKcal: 481, fatG: 21, saturatesG: 2.9, carbsG: 48, sugarsG: 5.2, proteinG: 25, saltG: 2.1 },
    illustration: 'chicken-burger',
  },
  {
    id: 'mcchicken-sandwich',
    name: 'McChicken® Sandwich',
    category: 'burgers-wraps',
    subCategory: 'Chicken & Fish',
    description:
      'Crispy coated chicken fillet paired with crisp shredded iceberg lettuce and creamy sandwich sauce in a toasted sesame-topped bun.',
    price: '~£4.79',
    calories: 388,
    availability: 'Permanent',
    dietary: [],
    mealOption: 'Medium Meal ~£6.69 · Large Meal ~£7.49',
    allergens: ['Wheat', 'Egg', 'Sesame', 'Mustard'],
    nutrition: { energyKcal: 388, fatG: 16, saturatesG: 2.2, carbsG: 41, sugarsG: 5.1, proteinG: 19, saltG: 1.5 },
    illustration: 'chicken-burger',
  },
  {
    id: 'mayo-chicken',
    name: 'Mayo Chicken',
    category: 'burgers-wraps',
    subCategory: 'Chicken & Fish',
    description:
      'Crispy coated chicken patty with shredded lettuce and cool mayo in a lightly toasted bun. A longtime Saver Menu staple.',
    price: 'From £1.39',
    calories: 342,
    availability: 'Permanent',
    dietary: [],
    isSaverMenu: true,
    mealOption: 'Saver Menu favourite',
    allergens: ['Wheat', 'Egg', 'Mustard'],
    nutrition: { energyKcal: 342, fatG: 15, saturatesG: 2.1, carbsG: 37, sugarsG: 4.5, proteinG: 14, saltG: 1.4 },
    illustration: 'chicken-burger',
  },
  {
    id: 'filet-o-fish',
    name: 'Filet-O-Fish®',
    category: 'burgers-wraps',
    subCategory: 'Chicken & Fish',
    description:
      'MSC-certified sustainable pollock fillet in a golden crisp breadcrumb coating, layered with creamy tartare sauce and half a slice of cheddar cheese in a steamed bun.',
    price: '~£4.79',
    calories: 329,
    availability: 'Permanent',
    dietary: [],
    mealOption: 'Medium Meal ~£6.69 · Large Meal ~£7.49',
    allergens: ['Fish', 'Wheat', 'Milk', 'Egg', 'Mustard'],
    nutrition: { energyKcal: 329, fatG: 13, saturatesG: 2.7, carbsG: 36, sugarsG: 4.3, proteinG: 15, saltG: 1.5 },
    illustration: 'fish-burger',
  },
  {
    id: 'mcplant',
    name: 'McPlant®',
    category: 'burgers-wraps',
    subCategory: 'Vegetarian & Vegan',
    description:
      'Co-developed with Beyond Meat®, featuring a juicy plant-based patty, vegan sandwich sauce, vegan cheese alternative, ketchup, mustard, onions, pickles, lettuce and tomato on a sesame bun.',
    price: '~£5.09',
    calories: 429,
    availability: 'Permanent',
    dietary: ['Vegan', 'Vegetarian'],
    mealOption: 'Medium Meal ~£6.99 · Large Meal ~£7.79',
    allergens: ['Wheat', 'Sesame', 'Mustard', 'Soya'],
    nutrition: { energyKcal: 429, fatG: 19, saturatesG: 5.5, carbsG: 42, sugarsG: 8.6, proteinG: 20, saltG: 2.0 },
    illustration: 'plant-burger',
  },
  {
    id: 'vegetable-deluxe',
    name: 'Vegetable Deluxe',
    category: 'burgers-wraps',
    subCategory: 'Vegetarian & Vegan',
    description:
      'Two crispy red pepper and pesto-flavoured goujons with creamy sandwich sauce and crisp shredded lettuce on a sesame seed bun. Certified vegetarian.',
    price: '~£4.59',
    calories: 377,
    availability: 'Permanent',
    dietary: ['Vegetarian'],
    mealOption: 'Medium Meal ~£6.49',
    allergens: ['Wheat', 'Egg', 'Sesame', 'Mustard'],
    nutrition: { energyKcal: 377, fatG: 16, saturatesG: 1.9, carbsG: 49, sugarsG: 5.3, proteinG: 8.5, saltG: 1.4 },
    illustration: 'plant-burger',
  },

  // =========================================================================
  // BURGERS & WRAPS — THE WRAPS & LIMITED-TIME BURGERS
  // =========================================================================
  {
    id: 'sweet-chilli-chicken-one',
    name: 'The Sweet Chilli Chicken One',
    category: 'burgers-wraps',
    subCategory: 'The Wraps',
    description:
      'Crispy or grilled British & Irish chicken breast strips with sweet chilli sauce, cool mayo, crisp lettuce and cucumber in a soft toasted tortilla wrap.',
    price: '~£3.89',
    calories: 474,
    availability: 'Permanent',
    dietary: [],
    isWrapOfTheDay: true,
    wrapDay: 'Monday & Saturday (£1.99 Wrap of the Day)',
    mealOption: 'Wrap of the Day £1.99 on Mon & Sat · Medium Meal ~£5.99',
    allergens: ['Wheat', 'Egg', 'Mustard'],
    nutrition: { energyKcal: 474, fatG: 17, saturatesG: 2.3, carbsG: 56, sugarsG: 10, proteinG: 24, saltG: 1.9 },
    illustration: 'wrap',
  },
  {
    id: 'bbq-bacon-chicken-one',
    name: 'The BBQ & Bacon Chicken One',
    category: 'burgers-wraps',
    subCategory: 'The Wraps',
    description:
      'Crispy or grilled chicken breast strips paired with streaky bacon, smoky BBQ sauce, cool mayo, fresh tomato and crisp lettuce in a warm tortilla wrap.',
    price: '~£3.89',
    calories: 496,
    availability: 'Permanent',
    dietary: [],
    isWrapOfTheDay: true,
    wrapDay: 'Tuesday & Friday (£1.99 Wrap of the Day)',
    mealOption: 'Wrap of the Day £1.99 on Tue & Fri · Medium Meal ~£5.99',
    allergens: ['Wheat', 'Egg', 'Mustard'],
    nutrition: { energyKcal: 496, fatG: 18, saturatesG: 3.1, carbsG: 54, sugarsG: 8.9, proteinG: 27, saltG: 2.2 },
    illustration: 'wrap',
  },
  {
    id: 'spicy-veggie-one',
    name: 'The Spicy Veggie One',
    category: 'burgers-wraps',
    subCategory: 'The Wraps',
    description:
      'Two crispy red pepper and pesto goujons, spicy relish, fresh tomato, lettuce and red onion folded inside a toasted tortilla wrap. Certified Vegan.',
    price: '~£3.89',
    calories: 363,
    availability: 'Permanent',
    dietary: ['Vegan', 'Vegetarian'],
    isWrapOfTheDay: true,
    wrapDay: 'Wednesday & Sunday (£1.99 Wrap of the Day)',
    mealOption: 'Wrap of the Day £1.99 on Wed & Sun · Medium Meal ~£5.99',
    allergens: ['Wheat'],
    nutrition: { energyKcal: 363, fatG: 11, saturatesG: 1.5, carbsG: 57, sugarsG: 7.1, proteinG: 7.9, saltG: 1.5 },
    illustration: 'wrap',
  },
  {
    id: 'caesar-bacon-chicken-one',
    name: 'The Caesar & Bacon Chicken One',
    category: 'burgers-wraps',
    subCategory: 'The Wraps',
    description:
      'Crispy or grilled chicken breast fillet with streaky bacon, Caesar-style dressing, crisp lettuce and crispy onions in a soft toasted tortilla wrap.',
    price: '~£3.89',
    calories: 505,
    availability: 'Permanent',
    dietary: [],
    isWrapOfTheDay: true,
    wrapDay: 'Thursday (£1.99 Wrap of the Day)',
    mealOption: 'Wrap of the Day £1.99 on Thu · Medium Meal ~£5.99',
    allergens: ['Wheat', 'Egg', 'Milk', 'Mustard'],
    nutrition: { energyKcal: 505, fatG: 20, saturatesG: 3.4, carbsG: 53, sugarsG: 4.9, proteinG: 27, saltG: 2.3 },
    illustration: 'wrap',
  },
  {
    id: 'snack-wrap',
    name: 'Crispy Chicken Snack Wrap',
    category: 'burgers-wraps',
    subCategory: 'The Wraps',
    description:
      'A snack-sized warm tortilla filled with crispy chicken strip, shredded lettuce and creamy mayo.',
    price: '~£1.99',
    calories: 285,
    availability: 'Permanent',
    dietary: [],
    isSaverMenu: true,
    mealOption: 'Saver Menu snack option',
    allergens: ['Wheat', 'Egg', 'Mustard'],
    nutrition: { energyKcal: 285, fatG: 12, saturatesG: 1.8, carbsG: 31, sugarsG: 2.6, proteinG: 13, saltG: 1.1 },
    illustration: 'wrap',
  },
  {
    id: 'big-arch-limited',
    name: 'The Big Arch®',
    category: 'burgers-wraps',
    subCategory: 'Limited-Time',
    description:
      'Limited-time promotional burger with two quarter-pound beef patties, three slices of white cheddar cheese, crispy onions, fresh onions, lettuce, pickles and tangy Big Arch sauce on a sesame & poppy seed bun.',
    price: '~£8.49',
    calories: 1057,
    availability: 'Limited-Time',
    dietary: [],
    mealOption: 'Limited-Time Promotional Menu · Subject to local availability',
    allergens: ['Wheat', 'Milk', 'Egg', 'Sesame', 'Mustard'],
    nutrition: { energyKcal: 1057, fatG: 61, saturatesG: 22, carbsG: 67, sugarsG: 12, proteinG: 57, saltG: 4.1 },
    illustration: 'double-beef',
  },
  {
    id: 'mccrispy-bbq-smokehouse',
    name: 'McCrispy® BBQ Smokehouse',
    category: 'burgers-wraps',
    subCategory: 'Limited-Time',
    description:
      'Limited-time twist on the McCrispy featuring smoky BBQ sauce, cheddar cheese, crispy onions and smoked streaky bacon with 100% chicken breast fillet.',
    price: '~£6.69',
    calories: 562,
    availability: 'Limited-Time',
    dietary: [],
    mealOption: 'Limited-Time Promotional Menu',
    allergens: ['Wheat', 'Milk', 'Egg', 'Mustard', 'Soya'],
    nutrition: { energyKcal: 562, fatG: 24, saturatesG: 4.8, carbsG: 55, sugarsG: 8.2, proteinG: 30, saltG: 2.4 },
    illustration: 'chicken-burger',
  },

  // =========================================================================
  // CHICKEN, SIDES & SNACKS
  // =========================================================================
  {
    id: 'mcnuggets-6',
    name: '6 Chicken McNuggets®',
    category: 'chicken-sides',
    subCategory: 'Chicken McNuggets® & Selects',
    description:
      'Six golden crispy battered nuggets made with 100% chicken breast meat, served with your choice of classic dip pot.',
    price: '~£4.69',
    calories: 259,
    availability: 'Permanent',
    dietary: [],
    mealOption: 'Medium Meal ~£6.59 · Includes 1 Dip',
    allergens: ['Wheat', 'Celery'],
    nutrition: { energyKcal: 259, fatG: 13, saturatesG: 1.7, carbsG: 17, sugarsG: 0.5, proteinG: 16, saltG: 0.72 },
    illustration: 'nuggets',
  },
  {
    id: 'mcnuggets-9',
    name: '9 Chicken McNuggets®',
    category: 'chicken-sides',
    subCategory: 'Chicken McNuggets® & Selects',
    description:
      'Nine 100% chicken breast McNuggets in our signature golden tempura batter, paired with two dip pots of your choice.',
    price: '~£5.29',
    calories: 388,
    availability: 'Permanent',
    dietary: [],
    mealOption: 'Medium Meal ~£7.19 · Includes 2 Dips',
    allergens: ['Wheat', 'Celery'],
    nutrition: { energyKcal: 388, fatG: 20, saturatesG: 2.5, carbsG: 26, sugarsG: 0.7, proteinG: 24, saltG: 1.1 },
    illustration: 'nuggets',
  },
  {
    id: 'mcnuggets-20-sharebox',
    name: '20 Chicken McNuggets® ShareBox',
    category: 'chicken-sides',
    subCategory: 'Sharing Boxes',
    description:
      'Made for sharing: twenty crisp 100% chicken breast McNuggets served with four signature dipping sauce pots.',
    price: '~£6.79',
    calories: 863,
    availability: 'Permanent',
    dietary: [],
    mealOption: 'Includes 4 Dip Pots',
    allergens: ['Wheat', 'Celery'],
    nutrition: { energyKcal: 863, fatG: 44, saturatesG: 5.5, carbsG: 58, sugarsG: 1.6, proteinG: 54, saltG: 2.4 },
    illustration: 'nuggets',
  },
  {
    id: 'chicken-selects-3',
    name: '3 Chicken Selects®',
    category: 'chicken-sides',
    subCategory: 'Chicken McNuggets® & Selects',
    description:
      'Three tender, seasoned whole chicken breast strips coated in a crisp golden crumb, served with a signature dip.',
    price: '~£4.59',
    calories: 359,
    availability: 'Permanent',
    dietary: [],
    mealOption: 'Medium Meal ~£6.49 · Includes 1 Dip',
    allergens: ['Wheat', 'Gluten'],
    nutrition: { energyKcal: 359, fatG: 18, saturatesG: 2.3, carbsG: 25, sugarsG: 0.6, proteinG: 23, saltG: 1.5 },
    illustration: 'selects',
  },
  {
    id: 'chicken-selects-5',
    name: '5 Chicken Selects®',
    category: 'chicken-sides',
    subCategory: 'Chicken McNuggets® & Selects',
    description:
      'Five succulent 100% chicken breast strips in seasoned crispy coating, served with two signature dip pots.',
    price: '~£5.89',
    calories: 599,
    availability: 'Permanent',
    dietary: [],
    mealOption: 'Medium Meal ~£7.79 · Includes 2 Dips',
    allergens: ['Wheat', 'Gluten'],
    nutrition: { energyKcal: 599, fatG: 30, saturatesG: 3.8, carbsG: 42, sugarsG: 1.0, proteinG: 39, saltG: 2.5 },
    illustration: 'selects',
  },
  {
    id: 'chicken-sharebox',
    name: 'Chicken ShareBox®',
    category: 'chicken-sides',
    subCategory: 'Sharing Boxes',
    description:
      'A crowd-pleasing sharing box combining 6 Chicken Selects® and 12 Chicken McNuggets® with four dip pots.',
    price: '~£9.99',
    calories: 1236,
    availability: 'Permanent',
    dietary: [],
    mealOption: 'Sharing Box · Includes 4 Dip Pots',
    allergens: ['Wheat', 'Celery'],
    nutrition: { energyKcal: 1236, fatG: 62, saturatesG: 7.9, carbsG: 85, sugarsG: 2.2, proteinG: 78, saltG: 4.4 },
    illustration: 'selects',
  },
  {
    id: 'fries-medium',
    name: 'Medium McDonald’s Fries',
    category: 'chicken-sides',
    subCategory: 'Fries & Sides',
    description:
      'Fluffy on the inside and golden crisp on the outside, cut from specially selected British potatoes and lightly seasoned with salt. Cooked in dedicated vegan-friendly vats.',
    price: '~£1.99',
    calories: 337,
    availability: 'Permanent',
    dietary: ['Vegan', 'Vegetarian'],
    mealOption: 'Included in Medium Extra Value Meals',
    allergens: ['None'],
    nutrition: { energyKcal: 337, fatG: 17, saturatesG: 1.5, carbsG: 42, sugarsG: 0.4, proteinG: 3.4, saltG: 0.62 },
    image: FRIES_SIDES_IMAGE,
    illustration: 'fries',
    featured: true,
  },
  {
    id: 'fries-large',
    name: 'Large McDonald’s Fries',
    category: 'chicken-sides',
    subCategory: 'Fries & Sides',
    description:
      'Generous large portion of our world-famous golden shoestring fries, lightly salted and cooked in dedicated plant-oil vats.',
    price: '~£2.59',
    calories: 444,
    availability: 'Permanent',
    dietary: ['Vegan', 'Vegetarian'],
    mealOption: 'Included in Large Extra Value Meals',
    allergens: ['None'],
    nutrition: { energyKcal: 444, fatG: 22, saturatesG: 2.0, carbsG: 55, sugarsG: 0.5, proteinG: 4.5, saltG: 0.82 },
    illustration: 'fries',
  },
  {
    id: 'fries-small',
    name: 'Small McDonald’s Fries',
    category: 'chicken-sides',
    subCategory: 'Fries & Sides',
    description:
      'Snack-sized portion of golden salted fries — part of the Saver Menu and available as a Happy Meal® side.',
    price: 'From £1.19',
    calories: 237,
    availability: 'Permanent',
    dietary: ['Vegan', 'Vegetarian'],
    isSaverMenu: true,
    mealOption: 'Saver Menu & Happy Meal® side',
    allergens: ['None'],
    nutrition: { energyKcal: 237, fatG: 12, saturatesG: 1.1, carbsG: 29, sugarsG: 0.3, proteinG: 2.4, saltG: 0.44 },
    illustration: 'fries',
  },
  {
    id: 'mozzarella-dippers',
    name: 'Mozzarella Dippers (3 Pieces)',
    category: 'chicken-sides',
    subCategory: 'Limited-Time Dippers',
    description:
      'Sticks of creamy mozzarella cheese coated in a crisp golden herb breadcrumb, served with rich tangy salsa dip. Available during promotional rotations.',
    price: '~£2.49',
    calories: 287,
    availability: 'Limited-Time',
    dietary: ['Vegetarian'],
    mealOption: 'Promotional Side · Also available as a 9-piece ShareBox',
    allergens: ['Milk', 'Wheat'],
    nutrition: { energyKcal: 287, fatG: 16, saturatesG: 8.6, carbsG: 23, sugarsG: 2.8, proteinG: 13, saltG: 1.3 },
    illustration: 'dippers',
  },
  {
    id: 'mozzarella-dippers-sharebox',
    name: 'Mozzarella Dippers ShareBox (9 Pieces)',
    category: 'chicken-sides',
    subCategory: 'Sharing Boxes',
    description:
      'Nine crispy breaded mozzarella cheese dippers accompanied by three pots of rich tomato salsa dip. Limited-time promotional sharer.',
    price: '~£6.49',
    calories: 861,
    availability: 'Limited-Time',
    dietary: ['Vegetarian'],
    mealOption: 'Promotional ShareBox · Includes 3 Salsa Dips',
    allergens: ['Milk', 'Wheat'],
    nutrition: { energyKcal: 861, fatG: 48, saturatesG: 26, carbsG: 69, sugarsG: 8.4, proteinG: 39, saltG: 3.9 },
    illustration: 'dippers',
  },
  {
    id: 'veggie-dippers-4',
    name: '4 Veggie Dippers',
    category: 'chicken-sides',
    subCategory: 'Fries & Sides',
    description:
      'Four crispy dippers crafted from red pepper, rice, sundried tomato pesto and split peas in a golden breadcrumb.',
    price: '~£4.39',
    calories: 325,
    availability: 'Permanent',
    dietary: ['Vegan', 'Vegetarian'],
    mealOption: 'Available as Medium Meal or Happy Meal®',
    allergens: ['None'],
    nutrition: { energyKcal: 325, fatG: 13, saturatesG: 1.1, carbsG: 43, sugarsG: 3.4, proteinG: 6.2, saltG: 1.2 },
    illustration: 'dippers',
  },
  {
    id: 'carrot-sticks-side-salad',
    name: 'Carrot Sticks & Side Salad',
    category: 'chicken-sides',
    subCategory: 'Fries & Sides',
    description:
      'Fresh crunchy UK-grown carrot batons or crisp lettuce, cucumber and tomato side salad for a light, refreshing side.',
    price: 'From £1.19',
    calories: 34,
    availability: 'Permanent',
    dietary: ['Vegan', 'Vegetarian'],
    mealOption: 'Available as a meal side swap',
    allergens: ['None'],
    nutrition: { energyKcal: 34, fatG: 0.2, saturatesG: 0.0, carbsG: 6.6, sugarsG: 5.8, proteinG: 0.8, saltG: 0.06 },
    illustration: 'salad-fruit',
  },
  {
    id: 'signature-dip-pots',
    name: 'Signature Dip Pots Selection',
    category: 'chicken-sides',
    subCategory: 'Dips & Extras',
    description:
      'Choose from Tomato Ketchup, Smoky BBQ, Sweet & Sour, Sweet Chilli, or Creamy Garlic Mayo — crafted for McNuggets, Selects and Fries.',
    price: 'Included / From £0.40',
    calories: 45,
    availability: 'Permanent',
    dietary: ['Vegetarian'],
    allergens: ['Mustard (varies by dip)'],
    nutrition: { energyKcal: 45, fatG: 0.3, saturatesG: 0.0, carbsG: 10, sugarsG: 8.5, proteinG: 0.3, saltG: 0.5 },
    illustration: 'dips',
  },

  // =========================================================================
  // DRINKS & DESSERTS
  // =========================================================================
  {
    id: 'coca-cola-classic',
    name: 'Coca-Cola® Classic',
    category: 'drinks-desserts',
    subCategory: 'Cold Soft Drinks',
    description:
      'Ice-cold, freshly dispensed Coca-Cola® Classic in Medium (400ml) or Large (500ml).',
    price: '~£1.89',
    calories: 170,
    availability: 'Permanent',
    dietary: ['Vegan', 'Vegetarian'],
    mealOption: 'Included in Extra Value Meals',
    allergens: ['None'],
    nutrition: { energyKcal: 170, fatG: 0, saturatesG: 0, carbsG: 42, sugarsG: 42, proteinG: 0, saltG: 0 },
    illustration: 'cold-drink',
  },
  {
    id: 'sprite-zero',
    name: 'Sprite Zero®',
    category: 'drinks-desserts',
    subCategory: 'Cold Soft Drinks',
    description:
      'Crisp lemon-lime zero-sugar refreshment served chilled over ice in Medium or Large.',
    price: '~£1.79',
    calories: 4,
    availability: 'Permanent',
    dietary: ['Vegan', 'Vegetarian'],
    mealOption: 'Included in Extra Value Meals',
    allergens: ['None'],
    nutrition: { energyKcal: 4, fatG: 0, saturatesG: 0, carbsG: 0, sugarsG: 0, proteinG: 0, saltG: 0.05 },
    illustration: 'cold-drink',
  },
  {
    id: 'fanta-orange-zero',
    name: 'Fanta® Orange Zero',
    category: 'drinks-desserts',
    subCategory: 'Cold Soft Drinks',
    description:
      'Sparkling, zesty orange flavour soft drink with zero added sugar, served cold with ice.',
    price: '~£1.79',
    calories: 16,
    availability: 'Permanent',
    dietary: ['Vegan', 'Vegetarian'],
    mealOption: 'Included in Extra Value Meals',
    allergens: ['None'],
    nutrition: { energyKcal: 16, fatG: 0, saturatesG: 0, carbsG: 3.1, sugarsG: 3.1, proteinG: 0, saltG: 0.04 },
    illustration: 'cold-drink',
  },
  {
    id: 'oasis-summer-fruits',
    name: 'Oasis® Summer Fruits',
    category: 'drinks-desserts',
    subCategory: 'Cold Soft Drinks',
    description:
      'Still summer berry and fruit juice drink, served chilled without fizz.',
    price: '~£1.79',
    calories: 64,
    availability: 'Permanent',
    dietary: ['Vegan', 'Vegetarian'],
    mealOption: 'Available in Small, Medium & Large',
    allergens: ['None'],
    nutrition: { energyKcal: 64, fatG: 0, saturatesG: 0, carbsG: 16, sugarsG: 16, proteinG: 0, saltG: 0.08 },
    illustration: 'cold-drink',
  },
  {
    id: 'buxton-mineral-water',
    name: 'Buxton® Still Mineral Water',
    category: 'drinks-desserts',
    subCategory: 'Cold Soft Drinks',
    description:
      '500ml bottle of pure British natural mineral water sourced from the Peak District.',
    price: '~£1.69',
    calories: 0,
    availability: 'Permanent',
    dietary: ['Vegan', 'Vegetarian'],
    mealOption: 'Available standalone or with any meal',
    allergens: ['None'],
    nutrition: { energyKcal: 0, fatG: 0, saturatesG: 0, carbsG: 0, sugarsG: 0, proteinG: 0, saltG: 0 },
    illustration: 'cold-drink',
  },
  {
    id: 'milkshakes-classic',
    name: 'McDonald’s Thick Milkshakes',
    category: 'drinks-desserts',
    subCategory: 'Milkshakes',
    description:
      'Velvety dairy milkshake blended thick and cold. Choose from Strawberry, Chocolate, Vanilla or Banana in Medium or Large.',
    price: '~£2.59',
    calories: 382,
    availability: 'Permanent',
    dietary: ['Vegetarian'],
    mealOption: 'Upgrade any Extra Value Meal drink',
    allergens: ['Milk'],
    nutrition: { energyKcal: 382, fatG: 9.8, saturatesG: 6.3, carbsG: 63, sugarsG: 54, proteinG: 9.5, saltG: 0.45 },
    illustration: 'milkshake',
  },
  {
    id: 'mccafe-flat-white',
    name: 'McCafé® Flat White',
    category: 'drinks-desserts',
    subCategory: 'McCafé® Coffees & Hot Drinks',
    description:
      '100% Rainforest Alliance certified Arabica double espresso topped with velvety steamed organic British milk.',
    price: '~£2.29',
    calories: 76,
    availability: 'Permanent',
    dietary: ['Vegetarian'],
    mealOption: 'Freshly ground to order',
    allergens: ['Milk'],
    nutrition: { energyKcal: 76, fatG: 3.1, saturatesG: 2.0, carbsG: 6.8, sugarsG: 6.7, proteinG: 5.1, saltG: 0.14 },
    illustration: 'mccafe',
  },
  {
    id: 'mccafe-latte-cappuccino',
    name: 'McCafé® Latte & Cappuccino',
    category: 'drinks-desserts',
    subCategory: 'McCafé® Coffees & Hot Drinks',
    description:
      'Smooth Arabica espresso blended with steamed organic milk (Latte) or rich micro-foam dusted with cocoa (Cappuccino). Also available iced.',
    price: '~£2.39',
    calories: 132,
    availability: 'Permanent',
    dietary: ['Vegetarian'],
    mealOption: 'Regular & Large sizes available',
    allergens: ['Milk'],
    nutrition: { energyKcal: 132, fatG: 5.2, saturatesG: 3.4, carbsG: 12, sugarsG: 12, proteinG: 8.8, saltG: 0.24 },
    illustration: 'mccafe',
  },
  {
    id: 'mccafe-hot-chocolate',
    name: 'McCafé® Hot Chocolate',
    category: 'drinks-desserts',
    subCategory: 'McCafé® Coffees & Hot Drinks',
    description:
      'Rich cocoa blended with steamed organic British milk for a smooth, warming treat.',
    price: '~£2.19',
    calories: 162,
    availability: 'Permanent',
    dietary: ['Vegetarian'],
    mealOption: 'Regular & Large sizes available',
    allergens: ['Milk'],
    nutrition: { energyKcal: 162, fatG: 5.1, saturatesG: 3.3, carbsG: 22, sugarsG: 20, proteinG: 6.6, saltG: 0.26 },
    illustration: 'mccafe',
  },
  {
    id: 'oreo-mcflurry',
    name: 'Oreo® McFlurry®',
    category: 'drinks-desserts',
    subCategory: 'McFlurry® & Desserts',
    description:
      'Cool vanilla dairy soft-serve swirled with crunchy Oreo® cookie pieces. Available in Regular or Mini Saver size.',
    price: '~£2.19',
    calories: 258,
    availability: 'Permanent',
    dietary: ['Vegetarian'],
    isSaverMenu: true,
    mealOption: 'Mini Oreo® McFlurry® available on Saver Menu (~£1.59)',
    allergens: ['Milk', 'Wheat', 'Soya'],
    nutrition: { energyKcal: 258, fatG: 8.6, saturatesG: 4.9, carbsG: 40, sugarsG: 31, proteinG: 5.2, saltG: 0.34 },
    image: DRINKS_DESSERTS_IMAGE,
    illustration: 'mcflurry',
    featured: true,
  },
  {
    id: 'smarties-maltesers-mcflurry',
    name: 'Smarties® & Maltesers® McFlurry®',
    category: 'drinks-desserts',
    subCategory: 'McFlurry® & Desserts',
    description:
      'Creamy soft-serve dairy ice cream mixed with colourful Smarties® or crisp Maltesers® honeycomb pieces.',
    price: '~£2.19',
    calories: 299,
    availability: 'Permanent',
    dietary: ['Vegetarian'],
    isSaverMenu: true,
    mealOption: 'Regular & Mini Saver sizes',
    allergens: ['Milk', 'Wheat', 'Barley'],
    nutrition: { energyKcal: 299, fatG: 9.7, saturatesG: 6.0, carbsG: 47, sugarsG: 39, proteinG: 5.6, saltG: 0.22 },
    illustration: 'mcflurry',
  },
  {
    id: 'seasonal-limited-mcflurry',
    name: 'Limited-Edition Promotional McFlurry®',
    category: 'drinks-desserts',
    subCategory: 'Limited-Time Desserts',
    description:
      'Rotating UK seasonal McFlurry flavours (such as Caramel, Cornetto-inspired or chocolate crunch editions) available for a limited promotional window.',
    price: '~£2.39',
    calories: 325,
    availability: 'Limited-Time',
    dietary: ['Vegetarian'],
    mealOption: 'Limited-Time Seasonal Dessert',
    allergens: ['Milk', 'Wheat', 'Soya'],
    nutrition: { energyKcal: 325, fatG: 11, saturatesG: 6.4, carbsG: 50, sugarsG: 41, proteinG: 5.8, saltG: 0.28 },
    illustration: 'mcflurry',
  },
  {
    id: 'apple-pie-sugar-donut',
    name: 'Apple Pie & Sugar Donut',
    category: 'drinks-desserts',
    subCategory: 'McFlurry® & Desserts',
    description:
      'Classic crispy pastry filled with warm spiced apple compote (Vegan), or a soft ring donut rolled in caster sugar (Vegetarian).',
    price: '~£1.69',
    calories: 243,
    availability: 'Permanent',
    dietary: ['Vegetarian', 'Vegan'],
    mealOption: 'Apple Pie is Vegan · Sugar Donut is Vegetarian',
    allergens: ['Wheat'],
    nutrition: { energyKcal: 243, fatG: 11, saturatesG: 1.5, carbsG: 33, sugarsG: 13, proteinG: 2.5, saltG: 0.45 },
    illustration: 'dessert-pie',
  },

  // =========================================================================
  // BREAKFAST (UNTIL 11:00AM)
  // =========================================================================
  {
    id: 'sausage-egg-mcmuffin',
    name: 'Sausage & Egg McMuffin®',
    category: 'breakfast',
    subCategory: 'McMuffins®',
    description:
      'Seasoned British pork sausage patty, a freshly cracked RSPCA Assured free-range egg and melting cheddar cheese inside a toasted English muffin.',
    price: '~£2.79',
    calories: 430,
    availability: 'Until 11:00am',
    dietary: [],
    mealOption: 'Served until 11:00am · Meal includes Hash Brown & Drink',
    allergens: ['Wheat', 'Egg', 'Milk'],
    nutrition: { energyKcal: 430, fatG: 23, saturatesG: 9.7, carbsG: 30, sugarsG: 3.1, proteinG: 26, saltG: 1.9 },
    image: BREAKFAST_SOURCING_IMAGE,
    illustration: 'mcmuffin',
  },
  {
    id: 'double-sausage-egg-mcmuffin',
    name: 'Double Sausage & Egg McMuffin®',
    category: 'breakfast',
    subCategory: 'McMuffins®',
    description:
      'Two savoury pork sausage patties, a free-range egg and cheddar cheese on a warm toasted English muffin.',
    price: '~£3.29',
    calories: 565,
    availability: 'Until 11:00am',
    dietary: [],
    mealOption: 'Served until 11:00am',
    allergens: ['Wheat', 'Egg', 'Milk'],
    nutrition: { energyKcal: 565, fatG: 33, saturatesG: 13, carbsG: 30, sugarsG: 3.1, proteinG: 36, saltG: 2.6 },
    illustration: 'mcmuffin',
  },
  {
    id: 'egg-cheese-mcmuffin',
    name: 'Egg & Cheese McMuffin®',
    category: 'breakfast',
    subCategory: 'McMuffins®',
    description:
      'A freshly cracked free-range British egg with a slice of melted cheddar cheese in a toasted English muffin.',
    price: '~£2.19',
    calories: 292,
    availability: 'Until 11:00am',
    dietary: ['Vegetarian'],
    mealOption: 'Served until 11:00am',
    allergens: ['Wheat', 'Egg', 'Milk'],
    nutrition: { energyKcal: 292, fatG: 12, saturatesG: 5.5, carbsG: 29, sugarsG: 2.9, proteinG: 16, saltG: 1.2 },
    illustration: 'mcmuffin',
  },
  {
    id: 'breakfast-wrap',
    name: 'Breakfast Wrap',
    category: 'breakfast',
    subCategory: 'Breakfast Wraps & Rolls',
    description:
      'Pork sausage patty, smoked back bacon, free-range folded egg, crispy hash brown and cheddar cheese with tomato ketchup or brown sauce in a toasted tortilla wrap.',
    price: '~£3.89',
    calories: 604,
    availability: 'Until 11:00am',
    dietary: [],
    mealOption: 'Served until 11:00am',
    allergens: ['Wheat', 'Egg', 'Milk'],
    nutrition: { energyKcal: 604, fatG: 33, saturatesG: 12, carbsG: 48, sugarsG: 4.5, proteinG: 28, saltG: 2.7 },
    illustration: 'wrap',
  },
  {
    id: 'hash-brown',
    name: 'Hash Brown',
    category: 'breakfast',
    subCategory: 'Breakfast Sides',
    description:
      'Crispy golden shredded potato patty, fried in dedicated vegetable oil vats. Vegan-friendly breakfast favourite.',
    price: 'From £1.19',
    calories: 138,
    availability: 'Until 11:00am',
    dietary: ['Vegan', 'Vegetarian'],
    mealOption: 'Served until 11:00am',
    allergens: ['None'],
    nutrition: { energyKcal: 138, fatG: 8.4, saturatesG: 0.8, carbsG: 14, sugarsG: 0.2, proteinG: 1.4, saltG: 0.65 },
    illustration: 'hashbrown',
  },

  // =========================================================================
  // HAPPY MEAL®
  // =========================================================================
  {
    id: 'happy-meal-mcnuggets',
    name: '4 Chicken McNuggets® Happy Meal®',
    category: 'happy-meal',
    subCategory: 'Happy Meal®',
    description:
      'Four 100% chicken breast McNuggets with choice of Small Fries, Carrot Sticks or Fruit Bag, a drink (Organic Milk, Water, Oasis or Fruit Shoot), plus a book or toy.',
    price: '~£3.79',
    calories: 386,
    availability: 'Permanent',
    dietary: [],
    mealOption: 'Includes Main + Side + Drink + Book or Toy',
    allergens: ['Wheat', 'Celery'],
    nutrition: { energyKcal: 386, fatG: 15, saturatesG: 2.1, carbsG: 44, sugarsG: 12, proteinG: 17, saltG: 0.9 },
    illustration: 'happy-meal',
  },
  {
    id: 'happy-meal-cheeseburger',
    name: 'Cheeseburger Happy Meal®',
    category: 'happy-meal',
    subCategory: 'Happy Meal®',
    description:
      'Classic 100% British and Irish beef Cheeseburger paired with choice of Carrot Sticks, Fruit Bag or Small Fries, drink, and a book or toy.',
    price: '~£3.79',
    calories: 535,
    availability: 'Permanent',
    dietary: [],
    mealOption: 'Includes Main + Side + Drink + Book or Toy',
    allergens: ['Wheat', 'Milk', 'Mustard'],
    nutrition: { energyKcal: 535, fatG: 24, saturatesG: 7.0, carbsG: 60, sugarsG: 8.5, proteinG: 18, saltG: 2.0 },
    illustration: 'happy-meal',
  },
  {
    id: 'happy-meal-veggie-dippers',
    name: '4 Veggie Dippers Happy Meal®',
    category: 'happy-meal',
    subCategory: 'Happy Meal®',
    description:
      'Four vegan red pepper & pesto Veggie Dippers served with Carrot Sticks or Small Fries, a drink, and a book or toy.',
    price: '~£3.79',
    calories: 379,
    availability: 'Permanent',
    dietary: ['Vegan', 'Vegetarian'],
    mealOption: 'Includes Main + Side + Drink + Book or Toy',
    allergens: ['None'],
    nutrition: { energyKcal: 379, fatG: 13, saturatesG: 1.1, carbsG: 56, sugarsG: 7.4, proteinG: 7.2, saltG: 1.3 },
    illustration: 'happy-meal',
  },
];


/**
 * Verified product photography. Images are attached by product ID so a
 * burger, side or drink can never inherit an unrelated category photo.
 * Items without a verified matching photo keep their own illustration.
 */
const VERIFIED_PRODUCT_IMAGES: Record<string, string> = {
  'big-mac': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-big-mac-april-promo%3Anutrition-calculator-tile?dpr=off&hei=822&wid=822',
  'quarter-pounder-cheese': 'https://corporate.mcdonalds.com/content/dam/sites/corp/nfl/newsroom/menu-items-2023/NR_202201_0007-005_QuarterPounderwithCheese_2000x2000.png',
  'double-quarter-pounder-cheese': 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202201_3426-005_DoubleQuarterPounderwithCheese_1564x1564-1%3Aproduct-header-mobile?dpr=off&hei=1313&wid=1313',
  'double-cheeseburger': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-double-cheeseburger-april-promo%3Anutrition-calculator-tile?dpr=off&hei=822&wid=822',
  'triple-cheeseburger': 'https://static.independent.co.uk/s3fs-public/thumbnails/image/2020/02/27/09/mcdonalds-triple-cheeseburger-0.jpg?fit=crop&height=900&width=1200',
  'cheeseburger': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-cheeseburger-april-promo%3Aproduct-header-mobile?dpr=off&hei=478&wid=829',
  'hamburger': 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202302_0001-999_Hamburger_Alt_1564x1564-1%3Anutrition-calculator-tile?resmode=sharp2',
  'mccrispy': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-mccrispy-4%3Anutrition-calculator-tile',
  'mcspicy': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-mcspicy-x-franks-redhot-may-new-promo%3Anutrition-calculator-tile',
  'mayo-chicken': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-mayo-chicken-april-promo%3Anutrition-calculator-tile?dpr=off&hei=822&wid=822',
  'filet-o-fish': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-filet-o-fish-april-promo%3Anutrition-calculator-tile?dpr=off&hei=822&wid=822',
  'sweet-chilli-chicken-one': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-The-Sweet-Chilli-Chicken-One-Grilled-March-Promo%3Aproduct-header-mobile',
  'mcnuggets-6': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-Chicken-McNuggets-6-pieces-2%3Aproduct-header-mobile?dpr=off&hei=478&wid=829',
  'chicken-selects-3': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-3ChickenSelects-832%3Anutrition-calculator-tile?dpr=off&hei=822&wid=822',
  'fries-medium': 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202002_8932_MediumFries_1564x1564-1%3Anutrition-calculator-tile?fmt=png-alpha&resmode=sharp2',
  'fries-large': 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202002_8932_MediumFries_1564x1564-1%3Anutrition-calculator-tile?fmt=png-alpha&resmode=sharp2',
  'fries-small': 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202002_8932_MediumFries_1564x1564-1%3Anutrition-calculator-tile?fmt=png-alpha&resmode=sharp2',
  'mozzarella-dippers': 'https://www.mcdonalds.com/content/dam/sites/uk/nfl/publications/mozzarella-dippers-with-salsa-dip-pbfull.jpg',
  'coca-cola-classic': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-Coca-Cola-Medium-feb-promo%3Anutrition-calculator-tile?dpr=off&hei=822&wid=822',
  'oreo-mcflurry': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-OreoMcFlurry-832%3Anutrition-calculator-tile?dpr=off&hei=822&wid=822',
  'smarties-maltesers-mcflurry': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-smarties-mcflurry-may-promo%3Aproduct-header-mobile',
  'sausage-egg-mcmuffin': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-Sausage-Egg-McMuffin-2%3Anutrition-calculator-tile',
  'happy-meal-cheeseburger': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-cheeseburger-april-promo%3Aproduct-header-mobile?dpr=off&hei=478&wid=829',
  'mcchicken-sandwich': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-mcchicken-sandwich-april-promo%3Anutrition-calculator-tile',
  'mcplant': 'https://static.independent.co.uk/2021/10/13/15/Mcdonalds_plant52.jpg?crop=1200%3A800&height=800&width=1200',
  'vegetable-deluxe': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-vegetable-deluxe-april-promo%3Anutrition-calculator-tile?dpr=off&hei=822&wid=822',
  'big-arch-limited': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-big-arch-June-promo%3Anutrition-calculator-tile?dpr=off&hei=822&wid=822',
  'mcnuggets-9': 'https://www.mcdonalds.com/content/dam/sites/de/nfl/newsroom/Presse-9_Chicken_McNuggets.jpg',
  'mozzarella-dippers-sharebox': 'https://www.mcdonalds.com/content/dam/sites/uk/nfl/publications/mozzarella-dippers-with-salsa-dip-pbfull.jpg',
  'sprite-zero': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-MediumSpriteZero-832%3Anutrition-calculator-tile?dpr=off&hei=822&wid=822',
  'fanta-orange-zero': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-MediumFantaZero-832%3Anutrition-calculator-tile?dpr=off&hei=822&wid=822',
  'oasis-summer-fruits': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-Oasis-Zero-Medium-sept-promo%3Aproduct-header-mobile?dpr=off&hei=476&wid=829',
  'milkshakes-classic': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-Vanilla-Milkshake-Medium-feb-promo%3Anutrition-calculator-tile?dpr=off&hei=822&wid=822',
  'mccafe-flat-white': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-Flat-White-jan-promo%3Anutrition-calculator-tile?dpr=off&hei=822&wid=822',
  'mccafe-hot-chocolate': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-Hot-Chocolate-Regular-v2%3Aproduct-header-mobile',
  'hash-brown': 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202211_0035_HashBrowns_Upright_1564x1564%3Aproduct-header-mobile?dpr=off&hei=1313&wid=1313',
  'bacon-double-cheeseburger': 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202302_4247-999_BaconDoubleCheeseburger_1564x1564-1%3Aproduct-header-mobile?dpr=off&hei=1313&wid=1313',
  'bbq-bacon-chicken-one': 'https://s7d1.scene7.com/is/image/mcdonalds/bbq-bacon-one-crispy%3A2-column-desktop?resmode=sharp2',
  'spicy-veggie-one': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-SpicyVeggieWrap-832%3Anutrition-calculator-tile?dpr=off&hei=822&wid=822',
  'caesar-bacon-chicken-one': 'https://s7d1.scene7.com/is/image/mcdonalds/caesar-bacon-wrap-pbfull%3A2-column-desktop?resmode=sharp2',
  'snack-wrap': 'https://www.mcdonalds.com/content/dam/sites/se/nfl/publications/MLCA0007-Kyckling-SnackWrap.jpg',
  'mccrispy-bbq-smokehouse': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-mccrispy-bbq-smokehouse-jan-promo%3Anutrition-calculator-tile',
  'mcnuggets-20-sharebox': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-20-chicken-mcnuggets-sharebox-april-promo-1%3Anutrition-calculator-tile?dpr=off&hei=822&wid=822',
  'chicken-sharebox': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-The-McDonalds-Chicken-Sharebox-Feb-Promo%3Anutrition-calculator-tile',
  'veggie-dippers-4': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-LMB400-veggie-dippers-4-pieces-meal-600kcal-april-promo%3Anutrition-calculator-tile?dpr=off&hei=822&wid=822',
  'buxton-mineral-water': 'https://www.buxtonwater.co.uk/sites/g/files/xknfdk681/files/styles/original/public/2022-01/Lead%20Still%20shot%20-%20Top%20of%20page.jpg.webp?itok=LfCdQVuh',
  'mccafe-latte-cappuccino': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-Cappuccino-Regular%3Aproduct-header-mobile?dpr=off&hei=476&wid=829',
  'double-sausage-egg-mcmuffin': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-Double-Sausage-Egg-McMuffin-2%3Aproduct-header-mobile?dpr=off&hei=478&wid=829',
  'egg-cheese-mcmuffin': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-Egg-Cheese-McMuffin-2%3Aproduct-header-mobile?dpr=off&hei=478&wid=829',
  'breakfast-wrap': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-Breakfast-Wrap-with-Ketchup-New-julypromo%3Aproduct-header-mobile?dpr=off&hei=478&wid=829',
  'happy-meal-mcnuggets': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-Chicken-McNuggets-4-pieces-2%3Anutrition-calculator-tile?resmode=sharp2',
  'happy-meal-veggie-dippers': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-Veggie-Dippers-2-carrot-bag-bottle-jan-promo%3Anutrition-calculator-tile',
  'signature-dip-pots': 'https://s7d1.scene7.com/is/image/mcdonalds/category_Condiments_new%3Anutrition-calculator-tile?resmode=sharp2',
  'seasonal-limited-mcflurry': 'https://hips.hearstapps.com/hmg-prod/images/be0ec047-f6a7-4452-b141-8b5a94560585.jpg?crop=0.670xw%3A1.00xh%3B0.104xw%2C0&resize=980%3A%2A',
  'chicken-selects-5': 'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-5ChickenSelects-832%3Anutrition-calculator-tile?dpr=off&hei=822&wid=822',
};


const PRODUCT_IMAGE_PAIRS: Record<string, [string, string]> = {
  'carrot-sticks-side-salad': [
    'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-CarrotSticks-832%3Anutrition-calculator-tile?dpr=off&hei=822&wid=822',
    'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-side-salad-jan-promo%3Anutrition-calculator-tile',
  ],
  'apple-pie-sugar-donut': [
    'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-ApplePie%3Aproduct-header-mobile?dpr=off&hei=478&wid=829',
    'https://s7d1.scene7.com/is/image/mcdonalds/mcdonalds-Sugar-Donut-Newjune-promo%3Anutrition-calculator-tile',
  ],
};

for (const item of MENU_ITEMS) {
  // Clear old broad-category assignments before applying exact product matches.
  delete item.image;
  delete item.imagePair;
  const verifiedImage = VERIFIED_PRODUCT_IMAGES[item.id];
  if (verifiedImage) item.image = verifiedImage;
  const pair = PRODUCT_IMAGE_PAIRS[item.id];
  if (pair) item.imagePair = pair;
}

export const WRAP_OF_THE_DAY_SCHEDULE = [
  { day: 'Monday', wrap: 'The Sweet Chilli Chicken One', note: 'Crispy or Grilled' },
  { day: 'Tuesday', wrap: 'The BBQ & Bacon Chicken One', note: 'Crispy or Grilled' },
  { day: 'Wednesday', wrap: 'The Spicy Veggie One', note: 'Vegan Certified' },
  { day: 'Thursday', wrap: 'The Caesar & Bacon Chicken One', note: 'Crispy or Grilled' },
  { day: 'Friday', wrap: 'The BBQ & Bacon Chicken One', note: 'Crispy or Grilled' },
  { day: 'Saturday', wrap: 'The Sweet Chilli Chicken One', note: 'Crispy or Grilled' },
  { day: 'Sunday', wrap: 'The Spicy Veggie One', note: 'Vegan Certified' },
];
