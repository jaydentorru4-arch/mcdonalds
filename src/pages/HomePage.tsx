import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { MENU_ITEMS, MenuItem } from '../data/menuData';
import { ProductCard } from '../components/ProductCard';
import { PageRoute } from '../components/Navbar';

interface HomePageProps {
  onNavigate: (page: PageRoute, options?: { categoryFilter?: string }) => void;
  onSelectItem: (item: MenuItem) => void;
}

interface PopularMealEntry {
  itemId: string;
  title: string;
  subtitle: string;
  mediumPrice: string;
  largePrice: string;
  mediumKcal: number;
  largeKcal: number;
}

const POPULAR_MEALS: PopularMealEntry[] = [
  {
    itemId: 'big-mac',
    title: 'Big Mac® Extra Value Meal',
    subtitle: 'Big Mac®, Fries & Cold Drink',
    mediumPrice: '~£7.09',
    largePrice: '~£7.89',
    mediumKcal: 830,
    largeKcal: 937,
  },
  {
    itemId: 'mccrispy',
    title: 'McCrispy® Extra Value Meal',
    subtitle: 'McCrispy®, Fries & Cold Drink',
    mediumPrice: '~£7.99',
    largePrice: '~£8.79',
    mediumKcal: 821,
    largeKcal: 928,
  },
  {
    itemId: 'mcnuggets-9',
    title: '9 Chicken McNuggets® Meal',
    subtitle: '9 McNuggets®, 2 Dips, Fries & Drink',
    mediumPrice: '~£7.19',
    largePrice: '~£7.99',
    mediumKcal: 725,
    largeKcal: 832,
  },
  {
    itemId: 'mcplant',
    title: 'McPlant® Extra Value Meal',
    subtitle: 'Vegan McPlant®, Fries & Cold Drink',
    mediumPrice: '~£6.99',
    largePrice: '~£7.79',
    mediumKcal: 766,
    largeKcal: 873,
  },
];

const HERO_FEATURED_ITEM_IDS = [
  'big-mac',
  'mccrispy',
  'mcnuggets-6',
  'oreo-mcflurry',
  'sausage-egg-mcmuffin',
];

const HERO_FEATURED_ITEMS = MENU_ITEMS.filter(
  (item) => HERO_FEATURED_ITEM_IDS.includes(item.id) && Boolean(item.image)
);

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectItem }) => {
  const [mealSize, setMealSize] = useState<'medium' | 'large'>('medium');
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  const currentHeroItem = HERO_FEATURED_ITEMS[activeHeroSlide] ?? MENU_ITEMS[0];

  useEffect(() => {
    if (heroPaused || HERO_FEATURED_ITEMS.length < 2) return;
    const timer = window.setInterval(() => {
      setActiveHeroSlide((current) => (current + 1) % HERO_FEATURED_ITEMS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [heroPaused, activeHeroSlide]);

  useEffect(() => {
    setHeroImageFailed(false);
  }, [currentHeroItem.id]);

  const showPreviousHeroItem = () => {
    setActiveHeroSlide((current) =>
      (current - 1 + HERO_FEATURED_ITEMS.length) % HERO_FEATURED_ITEMS.length
    );
  };

  const showNextHeroItem = () => {
    setActiveHeroSlide((current) => (current + 1) % HERO_FEATURED_ITEMS.length);
  };

  const featuredProducts = MENU_ITEMS.filter((item) => item.featured);
  return (
    <div>
      {/* 1. FEATURED MENU BANNER */}
      <section className="bg-[#27251F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div
            className="relative overflow-hidden border border-[#FFC72C]/35 bg-[#27251F]"
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured menu items"
            onMouseEnter={() => setHeroPaused(true)}
            onMouseLeave={() => setHeroPaused(false)}
            onFocus={() => setHeroPaused(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setHeroPaused(false);
              }
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[580px] lg:min-h-[540px]">
              <div className="flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-14">
                <p className="text-xs sm:text-sm font-extrabold tracking-[0.16em] text-[#FFC72C] uppercase mb-3">
                  Featured menu · {currentHeroItem.subCategory}
                </p>
                <p className="text-sm font-semibold text-white/75 mb-3">
                  A closer look at a McDonald&apos;s favourite
                </p>
                <h1
                  key={currentHeroItem.id}
                  className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.04] tracking-tight mb-5"
                  aria-live="polite"
                >
                  {currentHeroItem.name}
                </h1>
                <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl mb-6 line-clamp-4">
                  {currentHeroItem.description}
                </p>

                <div className="flex items-center gap-5 sm:gap-7 mb-7">
                  <div>
                    <p className="text-[11px] text-white/60 uppercase tracking-wider mb-1">From</p>
                    <p className="text-2xl font-black text-[#FFC72C] tabular-nums">
                      {currentHeroItem.price}
                    </p>
                  </div>
                  <div className="h-10 w-px bg-white/25" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] text-white/60 uppercase tracking-wider mb-1">Energy</p>
                    <p className="text-lg font-bold text-white tabular-nums">
                      {currentHeroItem.calories} kcal
                    </p>
                  </div>
                  <div className="h-10 w-px bg-white/25 hidden sm:block" aria-hidden="true" />
                  <p className="text-xs sm:text-sm font-semibold text-white/75 hidden sm:block">
                    {currentHeroItem.availability}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 mb-8">
                  <button
                    type="button"
                    onClick={() => onSelectItem(currentHeroItem)}
                    className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#FFC72C] text-[#27251F] text-sm font-extrabold hover:bg-white transition-colors cursor-pointer"
                  >
                    <span>View item</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('menu')}
                    className="inline-flex items-center gap-2 px-5 py-3 border border-white/75 text-white text-sm font-bold hover:bg-white hover:text-[#27251F] transition-colors cursor-pointer"
                  >
                    Explore full menu
                  </button>
                </div>

                <div className="flex items-center justify-between gap-4 max-w-sm">
                  <div className="flex items-center gap-2" aria-label="Choose featured menu item">
                    {HERO_FEATURED_ITEMS.map((item, index) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveHeroSlide(index)}
                        aria-label={`Show ${item.name}`}
                        aria-current={activeHeroSlide === index ? 'true' : undefined}
                        className={`h-1.5 transition-all duration-300 ${
                          activeHeroSlide === index ? 'w-9 bg-[#FFC72C]' : 'w-4 bg-white/45 hover:bg-white'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-white/70 tabular-nums">
                    {activeHeroSlide + 1} / {HERO_FEATURED_ITEMS.length}
                  </span>
                </div>
              </div>

              <div className="relative flex min-h-[300px] sm:min-h-[380px] lg:min-h-0 items-center justify-center bg-[#F7F6F3]">
                <div className="absolute top-5 left-5 z-10 bg-[#DA291C] text-white px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider">
                  On the menu
                </div>
                {!heroImageFailed && currentHeroItem.image ? (
                  <img
                    key={currentHeroItem.id}
                    src={currentHeroItem.image}
                    alt={currentHeroItem.name}
                    loading="eager"
                    onError={() => setHeroImageFailed(true)}
                    className="w-full h-full max-h-[520px] object-contain p-7 sm:p-10 lg:p-12 transition-opacity duration-500"
                  />
                ) : (
                  <div className="px-8 text-center text-[#27251F]/65 text-sm">
                    Product photo unavailable
                  </div>
                )}
                <div className="absolute bottom-5 right-5 z-10 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={showPreviousHeroItem}
                    aria-label="Previous featured menu item"
                    className="w-10 h-10 flex items-center justify-center bg-[#27251F] text-white border border-[#27251F] hover:bg-[#DA291C] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNextHeroItem}
                    aria-label="Next featured menu item"
                    className="w-10 h-10 flex items-center justify-center bg-[#27251F] text-white border border-[#27251F] hover:bg-[#DA291C] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED PRODUCTS */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#27251F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold text-[#DA291C] mb-2">
                Core Permanent Menu
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-black text-[#27251F] tracking-tight [text-wrap:balance]">
                Signature Menu Icons
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#DA291C] hover:text-[#27251F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View full UK menu</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featuredProducts.map((item) => (
              <ProductCard key={item.id} item={item} onSelect={onSelectItem} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. POPULAR MEALS SECTION (MCDONALD'S RED EDITORIAL BAND) */}
      <section className="bg-[#DA291C] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold text-[#FFC72C] mb-2">
                Extra Value Meals · Served Daily from 11:00am
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-black text-white tracking-tight [text-wrap:balance]">
                Popular Meals Across the UK
              </h2>
            </div>

            {/* Interactive Meal Size Toggle */}
            <div
              className="inline-flex p-1 bg-[#27251F]/25 rounded-md self-start md:self-auto"
              role="group"
              aria-label="Select meal size"
            >
              <button
                type="button"
                onClick={() => setMealSize('medium')}
                className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mealSize === 'medium'
                    ? 'bg-[#FFC72C] text-[#27251F]'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                Medium Meal
              </button>
              <button
                type="button"
                onClick={() => setMealSize('large')}
                className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mealSize === 'large'
                    ? 'bg-[#FFC72C] text-[#27251F]'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                Large Meal
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {POPULAR_MEALS.map((meal) => {
              const linkedItem = MENU_ITEMS.find((i) => i.id === meal.itemId);
              const displayPrice =
                mealSize === 'medium' ? meal.mediumPrice : meal.largePrice;
              const displayKcal =
                mealSize === 'medium' ? meal.mediumKcal : meal.largeKcal;

              return (
                <button
                  key={meal.itemId}
                  type="button"
                  onClick={() => linkedItem && onSelectItem(linkedItem)}
                  className="text-left bg-white text-[#27251F] p-6 rounded-md border border-[#27251F]/10 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC72C]"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#DA291C] mb-2 tabular-nums">
                      {mealSize === 'medium' ? 'Medium' : 'Large'} · {displayKcal} kcal (approx.)
                    </p>
                    <h3 className="font-display text-lg font-extrabold text-[#27251F] mb-2 leading-snug">
                      {meal.title}
                    </h3>
                    <p className="text-sm text-[#27251F]/75 leading-relaxed mb-5">
                      {meal.subtitle}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#27251F]/10 flex items-center justify-between">
                    <span className="text-lg font-extrabold text-[#27251F] tabular-nums">
                      {displayPrice}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#DA291C]">
                      <span>Inspect main</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. LATEST PROMOTIONS & MENU SPOTLIGHTS (GOLDEN YELLOW + BLACK EDITORIAL BAND) */}
      <section className="bg-[#FFC72C] text-[#27251F] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold text-[#27251F] mb-2">
              Current UK Highlights &amp; Daily Value
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-[#27251F] tracking-tight [text-wrap:balance]">
              Latest Promotions &amp; Menu Times
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* Promo 1: Wrap of the Day */}
            <div className="bg-white p-7 sm:p-8 rounded-md border border-[#27251F]/15 flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold text-[#DA291C] mb-2">
                  Daily Promotion · Permanent Wraps
                </p>
                <h3 className="font-display text-2xl font-black text-[#27251F] mb-3">
                  Wrap of the Day — £1.99
                </h3>
                <p className="text-sm sm:text-base text-[#27251F]/80 leading-relaxed mb-6">
                  Enjoy a rotating daily Big Flavour Wrap for £1.99 standalone, including The Sweet Chilli Chicken One, The BBQ &amp; Bacon Chicken One, and the vegan Spicy Veggie One.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('burgers-wraps')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold bg-[#27251F] text-white hover:bg-[#DA291C] transition-colors rounded-md cursor-pointer"
                >
                  <span>See weekly wrap schedule</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Promo 2: Saver Menu */}
            <div className="bg-[#27251F] text-white p-7 sm:p-8 rounded-md flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold text-[#FFC72C] mb-2">
                  Everyday Value · Starting From £1.19
                </p>
                <h3 className="font-display text-2xl font-black text-white mb-3">
                  The McDonald&apos;s Saver Menu®
                </h3>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-6">
                  Classic favourites at smaller prices — featuring the Hamburger (from £1.19), Cheeseburger (from £1.39), Mayo Chicken, Small Fries, Double Cheeseburger, and Mini McFlurry®.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('menu', { categoryFilter: 'saver' })}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold bg-[#FFC72C] text-[#27251F] hover:bg-white transition-colors rounded-md cursor-pointer"
                >
                  <span>Browse Saver Menu</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Promo 3: Limited-Time Items */}
            <div className="bg-white p-7 sm:p-8 rounded-md border border-[#27251F]/15 flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold text-[#DA291C] mb-2">
                  Limited-Time Promotional Lineup
                </p>
                <h3 className="font-display text-2xl font-black text-[#27251F] mb-3">
                  Mozzarella Dippers &amp; Limited Editions
                </h3>
                <p className="text-sm sm:text-base text-[#27251F]/80 leading-relaxed mb-6">
                  Alongside our permanent core menu, explore seasonal UK promotional favourites such as crispy Mozzarella Dippers, limited-edition McCrispy® builds, and seasonal McFlurry® flavours.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('chicken-sides')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold bg-[#DA291C] text-white hover:bg-[#27251F] transition-colors rounded-md cursor-pointer"
                >
                  <span>Chicken &amp; Sides</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('drinks-desserts')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold border border-[#27251F] text-[#27251F] hover:bg-[#27251F] hover:text-white transition-colors rounded-md cursor-pointer"
                >
                  <span>Drinks &amp; Desserts</span>
                </button>
              </div>
            </div>

            {/* Promo 4: Breakfast & UK Sourcing */}
            <div className="bg-white p-7 sm:p-8 rounded-md border border-[#27251F]/15 flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold text-[#DA291C] mb-2">
                  Breakfast Until 11:00am · UK Sourcing
                </p>
                <h3 className="font-display text-2xl font-black text-[#27251F] mb-3">
                  McMuffins® &amp; Our 1974 UK Heritage
                </h3>
                <p className="text-sm sm:text-base text-[#27251F]/80 leading-relaxed mb-6">
                  Start your morning with RSPCA Assured free-range egg McMuffins® until 11:00am, or read how we partner with 23,000+ British and Irish farmers under our Plan for Change.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('menu', { categoryFilter: 'breakfast' })}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold bg-[#27251F] text-white hover:bg-[#DA291C] transition-colors rounded-md cursor-pointer"
                >
                  <span>Breakfast Menu</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold border border-[#27251F] text-[#27251F] hover:bg-[#27251F] hover:text-white transition-colors rounded-md cursor-pointer"
                >
                  <span>About McDonald&apos;s UK</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
