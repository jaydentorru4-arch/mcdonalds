import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { MENU_ITEMS, MenuItem } from '../data/menuData';
import { ProductCard } from '../components/ProductCard';

interface FullMenuPageProps {
  initialFilter?: string;
  shouldFocusSearch?: boolean;
  onSearchFocused?: () => void;
  onSelectItem: (item: MenuItem) => void;
}

type CategoryFilterKey =
  | 'all'
  | 'burgers-wraps'
  | 'chicken-sides'
  | 'drinks-desserts'
  | 'breakfast'
  | 'happy-meal'
  | 'saver';

type SecondaryFilterKey = 'all' | 'permanent' | 'limited' | 'vegetarian' | 'vegan';

const SIDEBAR_CATEGORIES: { key: CategoryFilterKey; label: string }[] = [
  { key: 'all', label: 'Full Menu' },
  { key: 'burgers-wraps', label: 'Burgers & Wraps' },
  { key: 'chicken-sides', label: 'Chicken & Sides' },
  { key: 'drinks-desserts', label: 'Drinks & Desserts' },
  { key: 'breakfast', label: 'Breakfast (Until 11am)' },
  { key: 'happy-meal', label: 'Happy Meal®' },
  { key: 'saver', label: 'Saver Menu®' },
];

const SECONDARY_FILTERS: { key: SecondaryFilterKey; label: string }[] = [
  { key: 'all', label: 'All Items' },
  { key: 'permanent', label: 'Permanent Menu' },
  { key: 'limited', label: 'Limited-Time' },
  { key: 'vegetarian', label: 'Vegetarian' },
  { key: 'vegan', label: 'Vegan' },
];

export const FullMenuPage: React.FC<FullMenuPageProps> = ({
  initialFilter,
  shouldFocusSearch,
  onSearchFocused,
  onSelectItem,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilterKey>('all');
  const [secondaryFilter, setSecondaryFilter] = useState<SecondaryFilterKey>('all');
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (
      initialFilter === 'breakfast' ||
      initialFilter === 'happy-meal' ||
      initialFilter === 'saver'
    ) {
      setCategoryFilter(initialFilter);
      setSecondaryFilter('all');
    } else if (initialFilter === 'vegan') {
      setCategoryFilter('all');
      setSecondaryFilter('vegan');
    } else if (initialFilter === 'all') {
      setCategoryFilter('all');
      setSecondaryFilter('all');
    }
  }, [initialFilter]);

  useEffect(() => {
    if (shouldFocusSearch && searchInputRef.current) {
      searchInputRef.current.focus();
      onSearchFocused?.();
    }
  }, [shouldFocusSearch, onSearchFocused]);

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilterKey, number> = {
      all: MENU_ITEMS.length,
      'burgers-wraps': 0,
      'chicken-sides': 0,
      'drinks-desserts': 0,
      breakfast: 0,
      'happy-meal': 0,
      saver: 0,
    };
    for (const item of MENU_ITEMS) {
      counts[item.category] += 1;
      if (item.isSaverMenu) counts.saver += 1;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return MENU_ITEMS.filter((item) => {
      if (categoryFilter === 'saver') {
        if (!item.isSaverMenu) return false;
      } else if (categoryFilter !== 'all') {
        if (item.category !== categoryFilter) return false;
      }

      if (secondaryFilter === 'permanent' && item.availability !== 'Permanent') {
        return false;
      }
      if (secondaryFilter === 'limited' && item.availability !== 'Limited-Time') {
        return false;
      }
      if (secondaryFilter === 'vegetarian' && !item.dietary.includes('Vegetarian')) {
        return false;
      }
      if (secondaryFilter === 'vegan' && !item.dietary.includes('Vegan')) {
        return false;
      }

      if (q.length > 0) {
        const haystack =
          `${item.name} ${item.subCategory} ${item.description} ${item.dietary.join(' ')} ${item.availability}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [searchQuery, categoryFilter, secondaryFilter]);

  const resetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('all');
    setSecondaryFilter('all');
  };

  const activeCategoryLabel =
    SIDEBAR_CATEGORIES.find((c) => c.key === categoryFilter)?.label ?? 'Full Menu';

  return (
    <div className="bg-white min-h-screen">
      {/* Clean Official White Header Title Strip */}
      <section className="border-b border-[#27251F]/10 bg-white">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <p className="text-xs font-bold text-[#DA291C] mb-1.5">
            McDonald&apos;s UK · Our Food &amp; Menu
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-black text-[#27251F] tracking-tight mb-3">
            McDonald&apos;s UK Menu
          </h1>
          <p className="text-sm sm:text-base text-[#27251F]/75 max-w-2xl leading-relaxed">
            Browse our complete UK menu including Breakfast (served until 11:00am), Saver Menu®, Happy Meal®, vegetarian &amp; vegan choices, and clearly marked limited-time promotions. Guide prices vary by restaurant.
          </p>
        </div>
      </section>

      {/* Official Left-Sidebar + Right-Catalog Layout */}
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[248px_1fr] gap-8 lg:gap-10 items-start">
          {/* Desktop Sticky Sidebar / Mobile Scrollable Category List */}
          <aside className="lg:sticky lg:top-24" aria-label="Menu Categories">
            <h2 className="hidden lg:block font-display text-sm font-extrabold text-[#27251F] mb-3 px-2">
              Categories
            </h2>
            <div className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
              {SIDEBAR_CATEGORIES.map((cat) => {
                const active = categoryFilter === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setCategoryFilter(cat.key)}
                    className={`flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm rounded-[4px] whitespace-nowrap shrink-0 transition-colors cursor-pointer text-left ${
                      active
                        ? 'bg-[#FFC72C] text-[#27251F] font-extrabold'
                        : 'bg-[#F8F8F7] lg:bg-transparent text-[#27251F]/80 hover:bg-[#F8F8F7] hover:text-[#27251F] font-medium'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className="text-xs text-[#27251F]/60 tabular-nums">
                      {categoryCounts[cat.key]}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Main Menu Catalog Area */}
          <div>
            {/* Search & Dietary Toolbar */}
            <div className="bg-[#F8F8F7] border border-[#27251F]/10 rounded-[4px] p-4 sm:p-5 mb-8 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 text-[#27251F]/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Big Mac, McCrispy, Fries, McFlurry, Vegan..."
                    aria-label="Search McDonald's UK menu"
                    className="w-full h-11 pl-10 pr-10 bg-white border border-[#27251F]/20 rounded-[4px] text-sm text-[#27251F] placeholder:text-[#27251F]/45 focus:outline-none focus:border-[#DA291C]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-sm text-[#27251F]/60 hover:text-[#DA291C] cursor-pointer"
                      aria-label="Clear search query"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="text-xs sm:text-sm font-bold text-[#27251F]/75 tabular-nums whitespace-nowrap shrink-0">
                  {activeCategoryLabel} · {filteredItems.length}{' '}
                  {filteredItems.length === 1 ? 'item' : 'items'}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {SECONDARY_FILTERS.map((filter) => {
                  const active = secondaryFilter === filter.key;
                  return (
                    <button
                      key={filter.key}
                      type="button"
                      onClick={() => setSecondaryFilter(filter.key)}
                      className={`px-3 py-1.5 text-xs font-bold rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#27251F] text-[#FFC72C]'
                          : 'bg-white text-[#27251F]/80 border border-[#27251F]/15 hover:border-[#DA291C]'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}

                {(searchQuery || categoryFilter !== 'all' || secondaryFilter !== 'all') && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="ml-auto text-xs font-bold text-[#DA291C] hover:underline cursor-pointer"
                  >
                    Reset all
                  </button>
                )}
              </div>
            </div>

            {/* Product Grid */}
            {filteredItems.length === 0 ? (
              <div className="bg-[#F8F8F7] border border-[#27251F]/12 rounded-[4px] p-10 text-center">
                <h3 className="font-display text-xl font-black text-[#27251F] mb-2">
                  No menu items match your filter
                </h3>
                <p className="text-sm text-[#27251F]/75 mb-5">
                  Try clearing your search term or switching back to Full Menu.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-5 py-2.5 text-sm font-bold bg-[#FFC72C] text-[#27251F] hover:bg-[#DA291C] hover:text-white transition-colors rounded-[4px] cursor-pointer"
                >
                  Show all menu items
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredItems.map((item) => (
                  <ProductCard key={item.id} item={item} onSelect={onSelectItem} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
