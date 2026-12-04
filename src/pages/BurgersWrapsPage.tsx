import React, { useMemo, useState } from 'react';
import {
  BURGER_SPOTLIGHT_IMAGE,
  MENU_ITEMS,
  MenuItem,
  WRAP_OF_THE_DAY_SCHEDULE,
} from '../data/menuData';
import { ProductCard } from '../components/ProductCard';

interface BurgersWrapsPageProps {
  onSelectItem: (item: MenuItem) => void;
}

type SubCategoryFilter =
  | 'All'
  | 'Beef Classics'
  | 'Chicken & Fish'
  | 'Vegetarian & Vegan'
  | 'The Wraps'
  | 'Limited-Time';

const SUB_CATEGORIES: SubCategoryFilter[] = [
  'All',
  'Beef Classics',
  'Chicken & Fish',
  'Vegetarian & Vegan',
  'The Wraps',
  'Limited-Time',
];

export const BurgersWrapsPage: React.FC<BurgersWrapsPageProps> = ({ onSelectItem }) => {
  const [activeSub, setActiveSub] = useState<SubCategoryFilter>('All');
  const [heroImgError, setHeroImgError] = useState(false);

  const burgerItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.category === 'burgers-wraps'),
    []
  );

  const visibleItems = useMemo(() => {
    if (activeSub === 'All') return burgerItems;
    return burgerItems.filter((item) => item.subCategory === activeSub);
  }, [burgerItems, activeSub]);

  const handleScheduleClick = (wrapName: string) => {
    const match = burgerItems.find((item) => item.name === wrapName);
    if (match) onSelectItem(match);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Split Editorial Hero */}
      <section className="bg-[#DA291C] text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-stretch">
          <div className="px-4 sm:px-6 lg:px-10 py-14 lg:py-20 flex flex-col justify-center">
            <p className="text-xs font-bold text-[#FFC72C] mb-3">
              Served Daily from 11:00am · Permanent &amp; Promotional
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-black text-white leading-tight tracking-tight mb-5 [text-wrap:balance]">
              Burgers &amp; Big Flavour Wraps
            </h1>
            <p className="text-base text-white/90 leading-relaxed max-w-xl mb-6">
              100% British and Irish beef patties seared to order, crispy chicken breast fillets, vegan McPlant® burgers, and warm toasted tortilla wraps — including our £1.99 Wrap of the Day.
            </p>
            <div className="flex flex-wrap gap-6 pt-4 border-t border-white/20 text-sm">
              <div>
                <div className="font-display text-xl font-black text-[#FFC72C] tabular-nums">
                  100%
                </div>
                <div className="text-white/85 text-xs">British &amp; Irish Beef</div>
              </div>
              <div>
                <div className="font-display text-xl font-black text-[#FFC72C] tabular-nums">
                  £1.99
                </div>
                <div className="text-white/85 text-xs">Wrap of the Day</div>
              </div>
              <div>
                <div className="font-display text-xl font-black text-[#FFC72C] tabular-nums">
                  From £1.19
                </div>
                <div className="text-white/85 text-xs">Saver Menu Burgers</div>
              </div>
            </div>
          </div>

          <div className="relative min-h-[280px] lg:min-h-full bg-[#27251F] overflow-hidden">
            {!heroImgError ? (
              <img
                src={BURGER_SPOTLIGHT_IMAGE}
                alt="Big Mac double beef burger with sesame bun, cheddar cheese and signature sauce"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="w-full h-full lg:h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-10 text-[#FFC72C] font-display font-black text-2xl">
                Burgers &amp; Wraps
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-[#F7F6F3] border-b border-[#27251F]/10 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Burgers and Wraps categories">
            {SUB_CATEGORIES.map((sub) => {
              const active = activeSub === sub;
              return (
                <button
                  key={sub}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveSub(sub)}
                  className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#27251F] text-[#FFC72C]'
                      : 'bg-white text-[#27251F] border border-[#27251F]/15 hover:border-[#DA291C]'
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-bold text-[#27251F]/65 tabular-nums">
            {visibleItems.length} {visibleItems.length === 1 ? 'product' : 'products'}
          </span>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {visibleItems.map((item) => (
              <ProductCard key={item.id} item={item} onSelect={onSelectItem} />
            ))}
          </div>
        </div>
      </section>

      {/* Wrap of the Day Weekly Schedule */}
      <section className="bg-[#FFC72C] text-[#27251F] py-14 border-t border-[#27251F]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-bold text-[#DA291C] mb-1.5">
              UK Daily Promotion · £1.99 Standalone
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-[#27251F] tracking-tight">
              Wrap of the Day Weekly Schedule
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
            {WRAP_OF_THE_DAY_SCHEDULE.map((slot) => (
              <button
                key={slot.day}
                type="button"
                onClick={() => handleScheduleClick(slot.wrap)}
                className="bg-white p-4 rounded-md border border-[#27251F]/15 text-left hover:border-[#DA291C] hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-extrabold text-[#DA291C] mb-1.5">
                    {slot.day}
                  </div>
                  <div className="font-display text-sm font-black text-[#27251F] leading-snug mb-2">
                    {slot.wrap}
                  </div>
                </div>
                <div className="text-xs text-[#27251F]/65 pt-2 border-t border-[#27251F]/10">
                  {slot.note}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
