import React, { useMemo, useState } from 'react';
import {
  OFFICIAL_IMAGES,
  MENU_ITEMS,
  MenuItem,
} from '../data/menuData';
import { ProductCard } from '../components/ProductCard';

interface DrinksDessertsPageProps {
  onSelectItem: (item: MenuItem) => void;
}

type DrinksSubFilter =
  | 'All'
  | 'Cold Soft Drinks'
  | 'Milkshakes'
  | 'McCafé® Coffees & Hot Drinks'
  | 'McFlurry® & Desserts'
  | 'Limited-Time Desserts';

const SUB_FILTERS: DrinksSubFilter[] = [
  'All',
  'Cold Soft Drinks',
  'Milkshakes',
  'McCafé® Coffees & Hot Drinks',
  'McFlurry® & Desserts',
  'Limited-Time Desserts',
];

export const DrinksDessertsPage: React.FC<DrinksDessertsPageProps> = ({
  onSelectItem,
}) => {
  const [activeSub, setActiveSub] = useState<DrinksSubFilter>('All');
  const [coffeeSize, setCoffeeSize] = useState<'regular' | 'large'>('regular');

  const drinksItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.category === 'drinks-desserts'),
    []
  );

  const visibleItems = useMemo(() => {
    if (activeSub === 'All') return drinksItems;
    return drinksItems.filter((item) => item.subCategory === activeSub);
  }, [drinksItems, activeSub]);

  return (
    <div className="bg-white min-h-screen">
      {/* Split Editorial Hero */}
      <section className="bg-[#FFC72C] text-[#27251F]">
        <div className="max-w-[1260px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-stretch">
          <div className="px-4 sm:px-6 lg:px-10 py-14 lg:py-20 flex flex-col justify-center">
            <p className="text-xs font-bold text-[#DA291C] mb-3">
              McCafé® Barista · Refreshments · Soft-Serve
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-black text-[#27251F] leading-tight tracking-tight mb-5 [text-wrap:balance]">
              Drinks &amp; Desserts
            </h1>
            <p className="text-base text-[#27251F]/85 leading-relaxed max-w-xl mb-6">
              Chilled Coca-Cola®, Sprite Zero®, Fanta® Orange Zero, Oasis®, Buxton® water, thick dairy milkshakes, 100% Rainforest Alliance certified McCafé® coffees, and signature McFlurry® treats.
            </p>

            {/* Interactive McCafé Size Preview */}
            <div className="bg-white p-4 rounded-[4px] border border-[#27251F]/15 max-w-md">
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="text-xs font-extrabold text-[#27251F]">
                  McCafé® Coffee Size Guide
                </span>
                <div className="inline-flex p-0.5 bg-[#F7F6F3] border border-[#27251F]/10 rounded-sm">
                  <button
                    type="button"
                    onClick={() => setCoffeeSize('regular')}
                    className={`px-2.5 py-1 text-xs font-bold rounded-sm cursor-pointer ${
                      coffeeSize === 'regular'
                        ? 'bg-[#27251F] text-[#FFC72C]'
                        : 'text-[#27251F]/70'
                    }`}
                  >
                    Regular
                  </button>
                  <button
                    type="button"
                    onClick={() => setCoffeeSize('large')}
                    className={`px-2.5 py-1 text-xs font-bold rounded-sm cursor-pointer ${
                      coffeeSize === 'large'
                        ? 'bg-[#27251F] text-[#FFC72C]'
                        : 'text-[#27251F]/70'
                    }`}
                  >
                    Large
                  </button>
                </div>
              </div>
              <p className="text-xs text-[#27251F]/75 tabular-nums">
                {coffeeSize === 'regular'
                  ? 'Regular (12oz · ~340ml): Double Arabica espresso & steamed organic British milk — Latte 132 kcal.'
                  : 'Large (16oz · ~450ml): Extra steamed organic British milk & double espresso — Latte 175 kcal.'}
              </p>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-10 grid grid-cols-3 gap-4 items-center border-b border-[#27251F]/10">
            <img
              src={OFFICIAL_IMAGES.oreoMcFlurry}
              alt="Official McDonald’s UK Oreo McFlurry"
              referrerPolicy="no-referrer"
              className="w-full max-h-[220px] object-contain"
            />
            <img
              src={OFFICIAL_IMAGES.milkshake}
              alt="Official McDonald’s UK Strawberry Milkshake"
              referrerPolicy="no-referrer"
              className="w-full max-h-[250px] object-contain"
            />
            <img
              src={OFFICIAL_IMAGES.mcCafeLatte}
              alt="Official McDonald’s UK McCafé Latte"
              referrerPolicy="no-referrer"
              className="w-full max-h-[220px] object-contain"
            />
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-[#F7F6F3] border-b border-[#27251F]/10 py-5">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Drinks and Desserts categories">
            {SUB_FILTERS.map((sub) => {
              const active = activeSub === sub;
              return (
                <button
                  key={sub}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveSub(sub)}
                  className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#DA291C] text-white'
                      : 'bg-white text-[#27251F] border border-[#27251F]/15 hover:border-[#DA291C]'
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-bold text-[#27251F]/65 tabular-nums">
            {visibleItems.length} {visibleItems.length === 1 ? 'item' : 'items'}
          </span>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {visibleItems.map((item) => (
              <ProductCard key={item.id} item={item} onSelect={onSelectItem} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
