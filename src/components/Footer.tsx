import React from 'react';
import { ArrowUp } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { PageRoute } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageRoute, options?: { categoryFilter?: string }) => void;
  onOpenOrderModal: () => void;
  onScrollToTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenOrderModal,
  onScrollToTop,
}) => {
  return (
    <footer className="bg-white text-[#27251F] border-t border-[#27251F]/15">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Official 4-Column UK Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#27251F]/12">
          {/* Column 1: About Us */}
          <div>
            <h3 className="font-display text-sm font-extrabold text-[#27251F] mb-4">
              About Us
            </h3>
            <ul className="space-y-2.5 text-sm text-[#27251F]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#DA291C] transition-colors cursor-pointer text-left"
                >
                  About McDonald&apos;s UK
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#DA291C] transition-colors cursor-pointer text-left"
                >
                  1974 Woolwich Heritage
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#DA291C] transition-colors cursor-pointer text-left"
                >
                  Our Plan for Change
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#DA291C] transition-colors cursor-pointer text-left"
                >
                  British &amp; Irish Beef Sourcing
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Our Menu */}
          <div>
            <h3 className="font-display text-sm font-extrabold text-[#27251F] mb-4">
              Our Menu
            </h3>
            <ul className="space-y-2.5 text-sm text-[#27251F]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="hover:text-[#DA291C] transition-colors cursor-pointer text-left"
                >
                  Full UK Menu
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('burgers-wraps')}
                  className="hover:text-[#DA291C] transition-colors cursor-pointer text-left"
                >
                  Burgers &amp; Wraps
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('chicken-sides')}
                  className="hover:text-[#DA291C] transition-colors cursor-pointer text-left"
                >
                  Chicken, Sides &amp; Snacks
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('drinks-desserts')}
                  className="hover:text-[#DA291C] transition-colors cursor-pointer text-left"
                >
                  Drinks &amp; Desserts
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Food & Nutrition */}
          <div>
            <h3 className="font-display text-sm font-extrabold text-[#27251F] mb-4">
              Food &amp; Dietary
            </h3>
            <ul className="space-y-2.5 text-sm text-[#27251F]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('menu', { categoryFilter: 'breakfast' })}
                  className="hover:text-[#DA291C] transition-colors cursor-pointer text-left"
                >
                  Breakfast (Until 11:00am)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('menu', { categoryFilter: 'happy-meal' })}
                  className="hover:text-[#DA291C] transition-colors cursor-pointer text-left"
                >
                  Happy Meal®
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('menu', { categoryFilter: 'saver' })}
                  className="hover:text-[#DA291C] transition-colors cursor-pointer text-left"
                >
                  Saver Menu®
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('menu', { categoryFilter: 'vegan' })}
                  className="hover:text-[#DA291C] transition-colors cursor-pointer text-left"
                >
                  Vegetarian &amp; Vegan Options
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Help & Ordering */}
          <div>
            <h3 className="font-display text-sm font-extrabold text-[#27251F] mb-4">
              Help &amp; Ordering
            </h3>
            <ul className="space-y-2.5 text-sm text-[#27251F]/80 mb-6">
              <li>
                <button
                  type="button"
                  onClick={onOpenOrderModal}
                  className="hover:text-[#DA291C] transition-colors cursor-pointer text-left"
                >
                  Order Now &amp; McDelivery®
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenOrderModal}
                  className="hover:text-[#DA291C] transition-colors cursor-pointer text-left"
                >
                  UK Restaurant Locator
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#DA291C] transition-colors cursor-pointer text-left"
                >
                  Contact Customer Services
                </button>
              </li>
            </ul>

            <button
              type="button"
              onClick={onScrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold bg-[#FFC72C] text-[#27251F] hover:bg-[#DA291C] hover:text-white transition-colors rounded-[4px] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#27251F]"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to top</span>
            </button>
          </div>
        </div>

        {/* Bottom Sub-Footer */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer"
              aria-label="McDonald's UK Home"
            >
              <BrandMark compact />
            </button>
            <p className="text-xs text-[#27251F]/65 max-w-xl leading-relaxed">
              Prices and menu availability vary across UK high-street, motorway, and franchise restaurants. All nutritional data reflects standard UK serving recipes.
            </p>
          </div>

          <p className="text-xs font-medium text-[#27251F]/65 whitespace-nowrap shrink-0">
            © 2026 McDonald&apos;s UK Web Project
          </p>
        </div>
      </div>
    </footer>
  );
};
