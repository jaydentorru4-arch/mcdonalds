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

const CATEGORY_TABS: { key: CategoryFilterKey; label: string }[] = [
  { key: 'all', label: 'All Menu' },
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
    if (initialFilter === 'breakfast' || initialFilter === 'happy-meal' || initialFilter === 'saver') {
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
        const haystack = `${item.name} ${item.subCategory} ${item.description} ${item.dietary.join(' ')} ${item.availability}`.toLowerCase();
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

  return (
    <div className="bg-white min-h-screen">
      {/* Page Header */}
      <section className="bg-[#27251F] text-white py-12 lg:py-16 border-b-4 border-[#FFC72C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold text-[#FFC72C] mb-2">
            McDonald&apos;s UK · Complete Catalog
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-black text-white tracking-tight mb-4 [text-wrap:balance]">
            Full UK Menu
          </h1>
          <p className="text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
            Explore our complete permanent menu, Saver Menu® favourites, Breakfast items (served until 11:00am), Happy Meals®, vegetarian &amp; vegan choices, and clearly marked limited-time promotions. Guide prices vary by restaurant location.
          </p>
        </div>
      </section>

      {/* Search & Filter Controls */}
      <section className="bg-[#F7F6F3] border-b border-[#27251F]/10 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          {/* Search Input Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-xl">
              <Search
                className="w-5 h-5 text-[#27251F]/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Big Mac, McCrispy, Fries, McFlurry, Vegan..."
                aria-label="Search McDonald's UK menu"
                className="w-full h-11 pl-11 pr-10 bg-white border border-[#27251F]/20 rounded-md text-sm text-[#27251F] placeholder:text-[#27251F]/45 focus:outline-none focus:border-[#DA291C] focus:ring-2 focus:ring-[#DA291C]/20"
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

            <div className="text-sm font-semibold text-[#27251F]/75 tabular-nums">
              Showing {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
            </div>
          </div>

          {/* Primary Category Filter Tabs */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter menu by category"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = categoryFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategoryFilter(tab.key)}
                  className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#DA291C] text-white'
                      : 'bg-white text-[#27251F] border border-[#27251F]/15 hover:border-[#DA291C]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Availability & Dietary Filter Row */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-bold text-[#27251F]/65 mr-1">
              Refine by:
            </span>
            {SECONDARY_FILTERS.map((filter) => {
              const active = secondaryFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setSecondaryFilter(filter.key)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#27251F] text-[#FFC72C]'
                      : 'bg-white text-[#27251F]/80 border border-[#27251F]/15 hover:text-[#27251F]'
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
                className="ml-auto text-xs font-bold text-[#DA291C] hover:underline cursor-pointer whitespace-nowrap shrink-0"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredItems.length === 0 ? (
            <div className="bg-[#F7F6F3] border border-[#27251F]/15 rounded-md p-10 text-center max-w-xl mx-auto">
              <h2 className="font-display text-xl font-black text-[#27251F] mb-2">
                No menu items match your filter
              </h2>
              <p className="text-sm text-[#27251F]/75 mb-6">
                Try clearing your search term or switching back to All Menu items.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-5 py-2.5 text-sm font-bold bg-[#DA291C] text-white rounded-md hover:bg-[#27251F] transition-colors cursor-pointer"
              >
                Show all menu items
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredItems.map((item) => (
                <ProductCard key={item.id} item={item} onSelect={onSelectItem} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
