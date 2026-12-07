import React, { useMemo, useState } from 'react';
import {
  OFFICIAL_IMAGES,
  MENU_ITEMS,
  MenuItem,
} from '../data/menuData';
import { ProductCard } from '../components/ProductCard';

interface ChickenSidesPageProps {
  onSelectItem: (item: MenuItem) => void;
}

type ChickenSubFilter =
  | 'All'
  | 'Chicken McNuggets® & Selects'
  | 'Sharing Boxes'
  | 'Fries & Sides'
  | 'Limited-Time Dippers'
  | 'Dips & Extras';

const SUB_FILTERS: ChickenSubFilter[] = [
  'All',
  'Chicken McNuggets® & Selects',
  'Sharing Boxes',
  'Fries & Sides',
  'Limited-Time Dippers',
  'Dips & Extras',
];

const DIP_OPTIONS = [
  { name: 'Tomato Ketchup', note: 'Vegan · Classic sweet tomato dip' },
  { name: 'Smoky BBQ', note: 'Vegan · Rich hickory-style smoky sauce' },
  { name: 'Sweet & Sour', note: 'Vegan · Tangy apricot & pineapple glaze' },
  { name: 'Sweet Chilli', note: 'Vegan · Warm red chilli & garlic kick' },
  { name: 'Creamy Garlic Mayo', note: 'Vegetarian · Smooth herb garlic dip' },
];

export const ChickenSidesPage: React.FC<ChickenSidesPageProps> = ({ onSelectItem }) => {
  const [activeSub, setActiveSub] = useState<ChickenSubFilter>('All');

  const chickenSidesItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.category === 'chicken-sides'),
    []
  );

  const visibleItems = useMemo(() => {
    if (activeSub === 'All') return chickenSidesItems;
    return chickenSidesItems.filter((item) => item.subCategory === activeSub);
  }, [chickenSidesItems, activeSub]);

  return (
    <div className="bg-white min-h-screen">
      {/* Editorial Header + Official Visual Showcase */}
      <section className="bg-[#27251F] text-white">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold text-[#FFC72C] mb-3">
                100% Chicken Breast &amp; Golden Fries
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-black text-white leading-tight tracking-tight mb-4 [text-wrap:balance]">
                Chicken, Sides &amp; Snacks
              </h1>
              <p className="text-base text-white/85 leading-relaxed mb-6">
                Crispy Chicken McNuggets®, seasoned Chicken Selects®, sharing boxes, medium and large world-famous fries, vegan Veggie Dippers, and limited-time Mozzarella Dippers.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/15 text-xs">
                <div>
                  <div className="font-display text-lg font-black text-[#FFC72C]">
                    Permanent
                  </div>
                  <div className="text-white/75">McNuggets, Selects &amp; Fries</div>
                </div>
                <div>
                  <div className="font-display text-lg font-black text-[#FFC72C]">
                    Limited-Time
                  </div>
                  <div className="text-white/75">Mozzarella Dippers &amp; ShareBox</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="aspect-[4/3] rounded-[4px] overflow-hidden bg-white p-4 flex items-center justify-center">
                <img
                  src={OFFICIAL_IMAGES.mcnuggets20}
                  alt="Official McDonald’s UK 20 Chicken McNuggets ShareBox"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="aspect-[4/3] rounded-[4px] overflow-hidden bg-white p-4 flex items-center justify-center">
                <img
                  src={OFFICIAL_IMAGES.mozzarellaSharebox}
                  alt="Official McDonald’s UK Mozzarella Dippers ShareBox"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sub-Category Tabs */}
      <section className="bg-[#F7F6F3] border-b border-[#27251F]/10 py-5">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Chicken and Sides categories">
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

      {/* Signature Dip Pots Strip */}
      <section className="bg-[#DA291C] text-white py-14">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-bold text-[#FFC72C] mb-1.5">
              Included with McNuggets® &amp; Selects®
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white tracking-tight">
              Classic UK Dipping Pots
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {DIP_OPTIONS.map((dip) => (
              <div
                key={dip.name}
                className="bg-white text-[#27251F] p-5 rounded-[4px] border border-[#27251F]/10"
              >
                <div className="font-display text-base font-black text-[#27251F] mb-1.5">
                  {dip.name}
                </div>
                <p className="text-xs text-[#27251F]/70 leading-relaxed">
                  {dip.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
