import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  OFFICIAL_IMAGES,
  MENU_ITEMS,
  MenuItem,
} from '../data/menuData';
import { ProductCard } from '../components/ProductCard';
import { PageRoute } from '../components/Navbar';

interface HomePageProps {
  onNavigate: (
    page: PageRoute,
    options?: { categoryFilter?: string; focusSearch?: boolean }
  ) => void;
  onSelectItem: (item: MenuItem) => void;
  onOpenOrderModal: () => void;
}

interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  ctaLabel: string;
  footnote: string;
  targetPage: PageRoute;
  categoryFilter?: string;
  stageBg: string;
  primaryImg: string;
  primaryAlt: string;
  secondaryImg: string;
  secondaryAlt: string;
  tertiaryImg: string;
  tertiaryAlt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'big-mac-feast',
    eyebrow: "McDonald's UK Menu",
    title: 'Big Mac®. World-Famous Fries.',
    body: 'Made with 100% British and Irish beef, melting cheddar, crisp lettuce, and signature Big Mac sauce. Explore our full UK menu.',
    ctaLabel: 'Explore Menu',
    footnote: 'Served from 11am daily. Subject to availability.',
    targetPage: 'menu',
    stageBg: 'bg-[#DA291C]',
    primaryImg: OFFICIAL_IMAGES.bigMac,
    primaryAlt: 'Official McDonald’s UK Big Mac burger',
    secondaryImg: OFFICIAL_IMAGES.friesMedium,
    secondaryAlt: 'Official McDonald’s UK Medium Fries',
    tertiaryImg: OFFICIAL_IMAGES.cocaCola,
    tertiaryAlt: 'Official McDonald’s UK Coca-Cola Classic',
  },
  {
    id: 'mccrispy-chicken',
    eyebrow: '100% Chicken Breast',
    title: 'Crunch Time With McCrispy®.',
    body: 'Crispy chicken breast fillet with classic black pepper mayo on a glazed sourdough-style bun, plus 6, 9, and 20 McNuggets®.',
    ctaLabel: 'View Chicken & Sides',
    footnote: 'Permanent core menu item. Meal upgrades available.',
    targetPage: 'chicken-sides',
    stageBg: 'bg-[#FFC72C]',
    primaryImg: OFFICIAL_IMAGES.mcCrispy,
    primaryAlt: 'Official McDonald’s UK McCrispy chicken burger',
    secondaryImg: OFFICIAL_IMAGES.mcnuggets6,
    secondaryAlt: 'Official McDonald’s UK Chicken McNuggets',
    tertiaryImg: OFFICIAL_IMAGES.friesLarge,
    tertiaryAlt: 'Official McDonald’s UK Large Fries',
  },
  {
    id: 'breakfast-11am',
    eyebrow: 'Served Until 11:00am',
    title: 'Start Right With a McMuffin®.',
    body: 'Freshly cracked RSPCA Assured free-range British eggs, seasoned British pork sausage patties, and crispy vegan-friendly Hash Browns.',
    ctaLabel: 'See Breakfast Menu',
    footnote: 'Breakfast served 05:00 – 11:00 daily across UK restaurants.',
    targetPage: 'menu',
    categoryFilter: 'breakfast',
    stageBg: 'bg-[#27251F]',
    primaryImg: OFFICIAL_IMAGES.sausageMcMuffin,
    primaryAlt: 'Official McDonald’s UK Sausage & Egg McMuffin',
    secondaryImg: OFFICIAL_IMAGES.hashBrown,
    secondaryAlt: 'Official McDonald’s UK Hash Brown',
    tertiaryImg: OFFICIAL_IMAGES.mcCafeFlatWhite,
    tertiaryAlt: 'Official McDonald’s UK McCafé Flat White',
  },
];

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
    title: 'Big Mac® Meal',
    subtitle: 'Big Mac®, Fries & Cold Drink',
    mediumPrice: '~£7.09',
    largePrice: '~£7.89',
    mediumKcal: 830,
    largeKcal: 937,
  },
  {
    itemId: 'mccrispy',
    title: 'McCrispy® Meal',
    subtitle: 'McCrispy®, Fries & Cold Drink',
    mediumPrice: '~£7.99',
    largePrice: '~£8.79',
    mediumKcal: 821,
    largeKcal: 928,
  },
  {
    itemId: 'mcnuggets-9',
    title: '9 McNuggets® Meal',
    subtitle: '9 McNuggets®, 2 Dips, Fries & Drink',
    mediumPrice: '~£7.19',
    largePrice: '~£7.99',
    mediumKcal: 725,
    largeKcal: 832,
  },
  {
    itemId: 'mcplant',
    title: 'McPlant® Meal',
    subtitle: 'Vegan McPlant®, Fries & Drink',
    mediumPrice: '~£6.99',
    largePrice: '~£7.79',
    mediumKcal: 766,
    largeKcal: 873,
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectItem,
  onOpenOrderModal,
}) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const [mealSize, setMealSize] = useState<'medium' | 'large'>('medium');

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [slideIdx]);

  const featuredProducts = MENU_ITEMS.filter((item) => item.featured);
  const activeSlide = HERO_SLIDES[slideIdx];

  const handlePrevSlide = () => {
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNextSlide = () => {
    setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <div className="bg-white">
      {/* 1. OFFICIAL MCDONALD'S UK HERO CAROUSEL WITH OFFICIAL PRODUCT SHOWCASE */}
      <section className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
        <div
          className={`relative rounded-[4px] overflow-hidden ${activeSlide.stageBg} transition-colors duration-300`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 p-5 sm:p-8 lg:p-10 min-h-[460px] lg:min-h-[520px]">
            {/* Left White Campaign Card (Official UK Style) */}
            <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-[4px] shadow-xl">
              <p className="text-xs font-bold text-[#DA291C] mb-2">
                {activeSlide.eyebrow}
              </p>
              <h1 className="font-display text-2xl sm:text-[34px] font-black text-[#27251F] leading-[1.12] tracking-tight mb-3 [text-wrap:balance]">
                {activeSlide.title}
              </h1>
              <p className="text-sm sm:text-[15px] text-[#27251F]/80 leading-relaxed mb-5">
                {activeSlide.body}
              </p>
              <button
                type="button"
                onClick={() =>
                  onNavigate(activeSlide.targetPage, {
                    categoryFilter: activeSlide.categoryFilter,
                  })
                }
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold bg-[#FFC72C] text-[#27251F] hover:bg-[#DA291C] hover:text-white transition-colors rounded-[4px] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#27251F]"
              >
                <span>{activeSlide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <p className="mt-4 text-[11px] text-[#27251F]/60">
                {activeSlide.footnote}
              </p>
            </div>

            {/* Right Official Studio Product Trio Stage */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              <div className="bg-white rounded-[4px] p-5 sm:p-7 shadow-lg grid grid-cols-3 gap-3 sm:gap-5 items-end">
                <div className="col-span-1 flex flex-col items-center">
                  <img
                    src={activeSlide.secondaryImg}
                    alt={activeSlide.secondaryAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-36 sm:h-48 object-contain"
                  />
                </div>
                <div className="col-span-1 flex flex-col items-center">
                  <img
                    src={activeSlide.primaryImg}
                    alt={activeSlide.primaryAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-44 sm:h-56 object-contain"
                  />
                </div>
                <div className="col-span-1 flex flex-col items-center">
                  <img
                    src={activeSlide.tertiaryImg}
                    alt={activeSlide.tertiaryAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-36 sm:h-48 object-contain"
                  />
                </div>
              </div>

              {/* Carousel Controls */}
              <div className="flex items-center justify-end gap-3">
                <div
                  className="flex items-center gap-1.5 mr-2"
                  role="tablist"
                  aria-label="Hero slides"
                >
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === slideIdx}
                      aria-label={`Show slide ${idx + 1}: ${slide.title}`}
                      onClick={() => setSlideIdx(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === slideIdx
                          ? 'w-7 bg-white'
                          : 'w-2.5 bg-white/50 hover:bg-white/80'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handlePrevSlide}
                  aria-label="Previous campaign slide"
                  className="w-10 h-10 flex items-center justify-center rounded-[4px] bg-white text-[#27251F] hover:bg-[#FFC72C] transition-colors cursor-pointer shadow"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextSlide}
                  aria-label="Next campaign slide"
                  className="w-10 h-10 flex items-center justify-center rounded-[4px] bg-white text-[#27251F] hover:bg-[#FFC72C] transition-colors cursor-pointer shadow"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED MENU ICONS */}
      <section className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold text-[#DA291C] mb-1.5">
              Permanent Core Favourites
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-black text-[#27251F] tracking-tight">
              Featured Menu Products
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="text-sm font-bold text-[#27251F] hover:text-[#DA291C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            View full UK menu →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {featuredProducts.map((item) => (
            <ProductCard key={item.id} item={item} onSelect={onSelectItem} />
          ))}
        </div>
      </section>

      {/* 3. OFFICIAL-STYLE 2-COLUMN PROMO BLOCK 1 (IMAGE LEFT / COPY RIGHT) */}
      <section className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 bg-white rounded-[4px] border border-[#27251F]/10 p-6 sm:p-8 flex items-center justify-center aspect-[16/10]">
            <img
              src={OFFICIAL_IMAGES.mozzarellaSharebox}
              alt="Official McDonald’s UK Mozzarella Dippers ShareBox with salsa dip"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-bold text-[#DA291C]">
              Saver Menu® &amp; Daily Wrap Deals
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-[#27251F] leading-tight tracking-tight [text-wrap:balance]">
              Everyday Value From £1.19 &amp; £1.99 Wrap of the Day
            </h2>
            <p className="text-sm sm:text-base text-[#27251F]/80 leading-relaxed">
              Grab classic Saver Menu® staples including Hamburger, Cheeseburger, Mayo Chicken, Small Fries, and Mini McFlurry®, or pick up a rotating £1.99 Big Flavour Wrap every day of the week.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('menu', { categoryFilter: 'saver' })}
                className="px-6 py-3 text-sm font-bold bg-[#FFC72C] text-[#27251F] hover:bg-[#DA291C] hover:text-white transition-colors rounded-[4px] cursor-pointer"
              >
                Explore Saver Menu
              </button>
              <button
                type="button"
                onClick={() => onNavigate('burgers-wraps')}
                className="px-5 py-3 text-sm font-bold border border-[#27251F]/25 text-[#27251F] hover:border-[#DA291C] hover:text-[#DA291C] transition-colors rounded-[4px] cursor-pointer"
              >
                Wrap Schedule
              </button>
            </div>
            <p className="text-[11px] text-[#27251F]/60 pt-1">
              Prices vary by UK restaurant location. Limited-time Mozzarella Dippers subject to availability.
            </p>
          </div>
        </div>
      </section>

      {/* 4. POPULAR MEALS SECTION (MCDONALD'S RED BRAND BAND) */}
      <section className="bg-[#DA291C] text-white py-14 lg:py-16 my-4">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-bold text-[#FFC72C] mb-1.5">
                Extra Value Meals · Served From 11:00am
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-black text-white tracking-tight">
                Popular Meals Across the UK
              </h2>
            </div>

            <div
              className="inline-flex p-1 bg-[#27251F]/25 rounded-[4px] self-start md:self-auto"
              role="group"
              aria-label="Select meal size"
            >
              <button
                type="button"
                onClick={() => setMealSize('medium')}
                className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-[2px] transition-colors cursor-pointer ${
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
                className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-[2px] transition-colors cursor-pointer ${
                  mealSize === 'large'
                    ? 'bg-[#FFC72C] text-[#27251F]'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                Large Meal
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {POPULAR_MEALS.map((meal) => {
              const linkedItem = MENU_ITEMS.find((i) => i.id === meal.itemId);
              const price = mealSize === 'medium' ? meal.mediumPrice : meal.largePrice;
              const kcal = mealSize === 'medium' ? meal.mediumKcal : meal.largeKcal;

              return (
                <button
                  key={meal.itemId}
                  type="button"
                  onClick={() => linkedItem && onSelectItem(linkedItem)}
                  className="text-left bg-white text-[#27251F] p-5 rounded-[4px] hover:-translate-y-0.5 hover:shadow-lg transition-all duration-150 flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="h-32 w-full flex items-center justify-center mb-3">
                      {linkedItem?.image && (
                        <img
                          src={linkedItem.image}
                          alt={meal.title}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain"
                        />
                      )}
                    </div>
                    <p className="text-xs font-semibold text-[#DA291C] mb-1.5 tabular-nums">
                      {mealSize === 'medium' ? 'Medium' : 'Large'} · {kcal} kcal
                    </p>
                    <h3 className="font-display text-lg font-extrabold text-[#27251F] mb-1.5">
                      {meal.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#27251F]/75 mb-4">
                      {meal.subtitle}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#27251F]/10 flex items-center justify-between">
                    <span className="text-base font-extrabold text-[#27251F] tabular-nums">
                      {price}
                    </span>
                    <span className="text-xs font-bold text-[#DA291C]">
                      View main →
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. OFFICIAL-STYLE 2-COLUMN PROMO BLOCK 2 (COPY LEFT / IMAGE RIGHT) */}
      <section className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-4">
            <p className="text-xs font-bold text-[#DA291C]">
              McCafé® &amp; Sweet Treats
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-[#27251F] leading-tight tracking-tight [text-wrap:balance]">
              Freshly Ground Coffee, Shakes &amp; McFlurry®
            </h2>
            <p className="text-sm sm:text-base text-[#27251F]/80 leading-relaxed">
              Pair your meal with 100% Rainforest Alliance certified Arabica espresso, organic British milkshakes, or Oreo®, Smarties®, and seasonal Limited-Time McFlurry® desserts.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('drinks-desserts')}
                className="px-6 py-3 text-sm font-bold bg-[#FFC72C] text-[#27251F] hover:bg-[#DA291C] hover:text-white transition-colors rounded-[4px] cursor-pointer"
              >
                Drinks &amp; Desserts
              </button>
              <button
                type="button"
                onClick={onOpenOrderModal}
                className="px-5 py-3 text-sm font-bold border border-[#27251F]/25 text-[#27251F] hover:border-[#DA291C] hover:text-[#DA291C] transition-colors rounded-[4px] cursor-pointer"
              >
                MyMcDonald&apos;s Rewards
              </button>
            </div>
            <p className="text-[11px] text-[#27251F]/60 pt-1">
              Earn 100 points per £1 spent when ordering through the McDonald&apos;s UK App.
            </p>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 bg-white rounded-[4px] border border-[#27251F]/10 p-6 sm:p-8 grid grid-cols-3 gap-4 items-center aspect-[16/10]">
            <img
              src={OFFICIAL_IMAGES.oreoMcFlurry}
              alt="Official McDonald’s UK Oreo McFlurry"
              referrerPolicy="no-referrer"
              className="w-full h-36 sm:h-48 object-contain"
            />
            <img
              src={OFFICIAL_IMAGES.milkshake}
              alt="Official McDonald’s UK Strawberry Milkshake"
              referrerPolicy="no-referrer"
              className="w-full h-44 sm:h-56 object-contain"
            />
            <img
              src={OFFICIAL_IMAGES.mcCafeLatte}
              alt="Official McDonald’s UK McCafé Latte"
              referrerPolicy="no-referrer"
              className="w-full h-36 sm:h-48 object-contain"
            />
          </div>
        </div>
      </section>

      {/* 6. OFFICIAL-STYLE SOURCING & PLAN FOR CHANGE BANNER */}
      <section className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 lg:pb-20">
        <div className="bg-[#FFC72C] rounded-[4px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 bg-white p-8 flex items-center justify-center border border-[#FFC72C]">
            <img
              src={OFFICIAL_IMAGES.mcPlant}
              alt="Official McDonald’s UK McPlant burger"
              referrerPolicy="no-referrer"
              className="w-full max-h-[280px] object-contain"
            />
          </div>

          <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
            <p className="text-xs font-bold text-[#DA291C] mb-2">
              Serving the UK Since 1974 · Plan for Change
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-[#27251F] leading-tight tracking-tight mb-4 [text-wrap:balance]">
              100% British &amp; Irish Beef. Net Zero by 2040.
            </h2>
            <p className="text-sm sm:text-base text-[#27251F]/85 leading-relaxed mb-6">
              Since opening our first UK restaurant on Powis Street, Woolwich in 1974, we have partnered with over 23,000 British and Irish farmers to deliver quality ingredients and vegan-certified options like McPlant®.
            </p>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold bg-[#27251F] text-white hover:bg-[#DA291C] transition-colors rounded-[4px] cursor-pointer"
              >
                <span>About McDonald&apos;s UK</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
