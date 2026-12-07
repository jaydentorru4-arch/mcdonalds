import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  MENU_ITEMS,
  MenuItem,
  HERO_SLIDE_BIG_MAC_IMAGE,
  HERO_SLIDE_MCCRISP_IMAGE,
  HERO_SLIDE_MCFLURRY_IMAGE,
  HERO_SLIDE_BREAKFAST_IMAGE,
  FRIES_SIDES_IMAGE,
} from '../data/menuData';
import { PageRoute } from '../components/Navbar';

interface HomePageProps {
  onNavigate: (page: PageRoute, options?: { categoryFilter?: string }) => void;
  onSelectItem: (item: MenuItem) => void;
}

const HERO_SLIDES = [
  {
    image: HERO_SLIDE_BIG_MAC_IMAGE,
    alt: 'Big Mac burger',
    eyebrow: 'A McDonald’s classic',
    title: 'The Big Mac®',
    copy: 'Two beef patties, special sauce, lettuce, cheese, pickles and onions in a sesame seed bun.',
    action: 'Explore burgers',
    page: 'burgers-wraps' as PageRoute,
  },
  {
    image: HERO_SLIDE_MCCRISP_IMAGE,
    alt: 'McCrispy chicken burger',
    eyebrow: 'Crispy. Juicy. Delicious.',
    title: 'Meet the McCrispy®',
    copy: 'A crispy chicken breast fillet with fresh lettuce and black pepper mayo.',
    action: 'Explore chicken',
    page: 'burgers-wraps' as PageRoute,
  },
  {
    image: HERO_SLIDE_MCFLURRY_IMAGE,
    alt: 'Oreo McFlurry dessert',
    eyebrow: 'Something sweet',
    title: 'Make room for dessert',
    copy: 'Find your favourite sweet treats, cold drinks and McCafé® drinks.',
    action: 'Drinks & desserts',
    page: 'drinks-desserts' as PageRoute,
  },
  {
    image: HERO_SLIDE_BREAKFAST_IMAGE,
    alt: 'Sausage and Egg McMuffin',
    eyebrow: 'Good mornings start here',
    title: 'Breakfast at McDonald’s',
    copy: 'Discover breakfast favourites, from McMuffins® to Hash Browns.',
    action: 'Breakfast menu',
    page: 'menu' as PageRoute,
  },
];

const CATEGORY_LINKS = [
  { title: 'Burgers & Wraps', detail: 'From the Big Mac® to chicken wraps', image: HERO_SLIDE_BIG_MAC_IMAGE, page: 'burgers-wraps' as PageRoute },
  { title: 'Chicken & Sides', detail: 'McNuggets®, fries and more', image: FRIES_SIDES_IMAGE, page: 'chicken-sides' as PageRoute },
  { title: 'Drinks & Desserts', detail: 'McFlurry®, milkshakes and McCafé®', image: HERO_SLIDE_MCFLURRY_IMAGE, page: 'drinks-desserts' as PageRoute },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectItem }) => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[activeSlide];
  const featuredProducts = MENU_ITEMS.filter((item) => item.featured).slice(0, 3);

  const previousSlide = () => {
    setActiveSlide((current) => (current - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };
  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % HERO_SLIDES.length);
  };

  return (
    <div className="bg-white">
      {/* Campaign-style hero: genuine McDonald's product photography, no generated artwork. */}
      <section className="relative overflow-hidden bg-[#FFC72C]">
        <div className="mx-auto grid min-h-[480px] max-w-7xl grid-cols-1 items-center gap-4 px-5 py-10 sm:px-8 lg:min-h-[570px] lg:grid-cols-2 lg:gap-8 lg:px-12 lg:py-12">
          <div className="relative z-10 order-2 max-w-xl pb-12 lg:order-1 lg:pb-0">
            <p className="mb-4 text-sm font-extrabold uppercase tracking-[0.12em] text-[#27251F]">{slide.eyebrow}</p>
            <h1 className="mb-5 max-w-lg text-5xl font-black leading-[0.98] tracking-tight text-[#27251F] sm:text-6xl lg:text-7xl">{slide.title}</h1>
            <p className="mb-8 max-w-md text-base leading-relaxed text-[#27251F] sm:text-lg">{slide.copy}</p>
            <button
              type="button"
              onClick={() => onNavigate(slide.page)}
              className="inline-flex min-h-12 items-center gap-3 bg-[#DA291C] px-7 py-3.5 text-sm font-extrabold text-white transition-colors hover:bg-[#27251F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#27251F]"
            >
              {slide.action}<ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="relative order-1 flex min-h-[250px] items-center justify-center lg:order-2 lg:min-h-[430px]">
            {HERO_SLIDES.map((item, index) => (
              <img
                key={item.image}
                src={item.image}
                alt={item.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
                onError={(event) => { event.currentTarget.style.visibility = 'hidden'; }}
                className={`absolute inset-0 m-auto h-full max-h-[440px] w-full object-contain transition-opacity duration-500 ${activeSlide === index ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
                aria-hidden={activeSlide !== index}
              />
            ))}
          </div>
        </div>

        <div className="absolute bottom-4 left-5 z-20 flex items-center gap-2 sm:left-8 lg:left-[max(3rem,calc((100vw-80rem)/2))]">
          {HERO_SLIDES.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`Show ${item.title} slide`}
              aria-current={activeSlide === index ? 'true' : undefined}
              className={`h-1.5 transition-all ${activeSlide === index ? 'w-9 bg-[#27251F]' : 'w-5 bg-[#27251F]/35 hover:bg-[#27251F]/70'}`}
            />
          ))}
        </div>
        <div className="absolute bottom-3 right-4 z-20 flex gap-2 sm:right-8">
          <button type="button" onClick={previousSlide} aria-label="Previous promotion" className="flex h-9 w-9 items-center justify-center border border-[#27251F]/60 text-[#27251F] transition-colors hover:bg-[#27251F] hover:text-white">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={nextSlide} aria-label="Next promotion" className="flex h-9 w-9 items-center justify-center border border-[#27251F]/60 text-[#27251F] transition-colors hover:bg-[#27251F] hover:text-white">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      {/* Quick route into the real menu categories. */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.12em] text-[#DA291C]">Take your pick</p>
            <h2 className="text-3xl font-black tracking-tight text-[#27251F] sm:text-4xl">Explore our menu</h2>
          </div>
          <button type="button" onClick={() => onNavigate('menu')} className="inline-flex items-center gap-2 text-sm font-bold text-[#27251F] underline decoration-[#DA291C] decoration-2 underline-offset-4 hover:text-[#DA291C]">
            View full menu <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {CATEGORY_LINKS.map((category) => (
            <button
              key={category.title}
              type="button"
              onClick={() => onNavigate(category.page)}
              className="group flex min-h-[280px] flex-col border-b-4 border-[#FFC72C] bg-[#F8F7F4] text-left transition-colors hover:bg-[#FFF4CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DA291C]"
            >
              <div className="flex h-52 items-center justify-center overflow-hidden bg-white p-5">
                <img src={category.image} alt="" loading="lazy" className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 items-center justify-between gap-4 px-5 py-5">
                <div>
                  <h3 className="text-xl font-extrabold text-[#27251F]">{category.title}</h3>
                  <p className="mt-1 text-sm text-[#27251F]/70">{category.detail}</p>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-[#DA291C]" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured menu items use the actual product images already stored in the menu data. */}
      <section className="bg-[#F8F7F4] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.12em] text-[#DA291C]">A few favourites</p>
              <h2 className="text-3xl font-black tracking-tight text-[#27251F] sm:text-4xl">Fan favourites</h2>
            </div>
            <button type="button" onClick={() => onNavigate('menu')} className="inline-flex items-center gap-2 text-sm font-bold text-[#27251F] underline decoration-[#DA291C] decoration-2 underline-offset-4 hover:text-[#DA291C]">
              See everything <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-0 border-y border-[#27251F]/15 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectItem(item)}
                className="group flex min-h-[300px] flex-col border-b border-[#27251F]/15 bg-white p-5 text-left transition-colors hover:bg-[#FFF9E8] sm:border-r lg:border-b-0"
              >
                <div className="flex h-48 items-center justify-center">
                  {item.image ? <img src={item.image} alt={item.name} loading="lazy" className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105" /> : <span className="text-sm text-[#27251F]/50">Image unavailable</span>}
                </div>
                <div className="mt-auto flex w-full items-end justify-between gap-3 pt-4">
                  <div>
                    <h3 className="text-lg font-extrabold text-[#27251F] group-hover:text-[#DA291C]">{item.name}</h3>
                    <p className="mt-1 text-sm text-[#27251F]/65">{item.price}</p>
                  </div>
                  <ArrowRight className="mb-1 h-5 w-5 shrink-0 text-[#DA291C]" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Brand feature band: restrained colours and a direct route to more information. */}
      <section className="bg-[#27251F] text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center lg:px-12">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.12em] text-[#FFC72C]">More to enjoy</p>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">There’s more to McDonald’s</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80">Find out more about our food, our ingredients and the people behind your favourites.</p>
          </div>
          <button type="button" onClick={() => onNavigate('about')} className="inline-flex min-h-12 items-center gap-3 bg-[#FFC72C] px-7 py-3.5 text-sm font-extrabold text-[#27251F] transition-colors hover:bg-white">
            About McDonald’s <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
