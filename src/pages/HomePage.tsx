import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  HERO_IMAGE,
  HERO_SLIDE_BIG_MAC_IMAGE,
  HERO_SLIDE_MCCRISP_IMAGE,
  HERO_SLIDE_MCFLURRY_IMAGE,
  HERO_SLIDE_BREAKFAST_IMAGE,
  MENU_ITEMS,
  MenuItem,
} from '../data/menuData';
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

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectItem }) => {
  const [mealSize, setMealSize] = useState<'medium' | 'large'>('medium');
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  const heroSlides = [
    {
      image: HERO_IMAGE,
      alt: "McDonald's Saver Bundle meal",
      label: 'Everyday favourites',
    },
    {
      image: HERO_SLIDE_BIG_MAC_IMAGE,
      alt: 'McDonald’s Big Mac burger',
      label: 'The Big Mac',
    },
    {
      image: HERO_SLIDE_MCCRISP_IMAGE,
      alt: 'McDonald’s McCrispy chicken sandwich',
      label: 'Crispy chicken favourites',
    },
    {
      image: HERO_SLIDE_MCFLURRY_IMAGE,
      alt: 'McDonald’s Oreo McFlurry',
      label: 'A sweet treat',
    },
    {
      image: HERO_SLIDE_BREAKFAST_IMAGE,
      alt: 'McDonald’s Sausage and Egg McMuffin',
      label: 'Breakfast favourites',
    },
  ];

  useEffect(() => {
    if (heroPaused) return;
    const timer = window.setInterval(() => {
      setActiveHeroSlide((current) => (current + 1) % heroSlides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [heroPaused, heroSlides.length]);

  const showPreviousHeroSlide = () => {
    setActiveHeroSlide((current) => (current - 1 + heroSlides.length) % heroSlides.length);
  };

  const showNextHeroSlide = () => {
    setActiveHeroSlide((current) => (current + 1) % heroSlides.length);
  };

  const featuredProducts = MENU_ITEMS.filter((item) => item.featured);

  return (
    <div>
      {/* 1. CINEMATIC HERO */}
      <section className="relative bg-[#27251F] overflow-hidden">
        <div
          className="relative min-h-[540px] lg:min-h-[620px] flex items-center"
          onMouseEnter={() => setHeroPaused(true)}
          onMouseLeave={() => setHeroPaused(false)}
          onFocus={() => setHeroPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setHeroPaused(false);
            }
          }}
        >
          <div
            className="absolute inset-0"
            role="group"
            aria-roledescription="carousel"
            aria-label="Featured McDonald's food slideshow"
          >
            {heroSlides.map((slide, index) => (
              <img
                key={slide.image}
                src={slide.image}
                alt={slide.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : 'auto'}
                onError={(event) => {
                  event.currentTarget.style.visibility = 'hidden';
                }}
                aria-hidden={activeHeroSlide !== index}
                className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 motion-reduce:transition-none ${
                  activeHeroSlide === index ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
          </div>

          {/* Measured contrast scrim */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#27251F]/92 via-[#27251F]/70 to-[#27251F]/25"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
            <div className="max-w-2xl">
              <p className="text-sm font-bold text-[#FFC72C] tracking-wide mb-3">
                McDonald&apos;s UK Menu · 100% British &amp; Irish Beef
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.06] tracking-tight mb-5 [text-wrap:balance]">
                Britain&apos;s Iconic Favourites, Freshly Made.
              </h1>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed mb-8 max-w-xl">
                From the legendary Big Mac® and crispy chicken breast McCrispy® to Saver Menu staples starting from £1.19 and freshly ground McCafé® coffee.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-extrabold bg-[#FFC72C] text-[#27251F] hover:bg-white transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('burgers-wraps')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-bold border-2 border-white text-white hover:bg-white hover:text-[#27251F] transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC72C]"
                >
                  <span>Burgers &amp; Wraps</span>
                </button>
              </div>
            </div>
          </div>

          <div className="absolute bottom-5 right-4 sm:right-8 z-20 flex items-center gap-2">
            <span className="mr-1 text-xs font-semibold text-white drop-shadow" aria-live="polite">
              {heroSlides[activeHeroSlide].label} · {activeHeroSlide + 1}/{heroSlides.length}
            </span>
            <button
              type="button"
              onClick={showPreviousHeroSlide}
              aria-label="Previous hero slide"
              className="w-9 h-9 flex items-center justify-center border border-white/80 bg-[#27251F]/55 text-white hover:bg-white hover:text-[#27251F] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={showNextHeroSlide}
              aria-label="Next hero slide"
              className="w-9 h-9 flex items-center justify-center border border-white/80 bg-[#27251F]/55 text-white hover:bg-white hover:text-[#27251F] transition-colors"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="absolute bottom-6 left-4 sm:left-8 z-20 flex items-center gap-2" aria-label="Choose slideshow image">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.image}
                type="button"
                onClick={() => setActiveHeroSlide(index)}
                aria-label={`Show slide ${index + 1}: ${slide.label}`}
                aria-current={activeHeroSlide === index ? 'true' : undefined}
                className={`h-1.5 transition-all duration-300 ${
                  activeHeroSlide === index ? 'w-8 bg-[#FFC72C]' : 'w-4 bg-white/70 hover:bg-white'
                }`}
              />
            ))}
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
