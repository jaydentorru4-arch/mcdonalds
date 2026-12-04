import React from 'react';
import { ArrowUp } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { PageRoute } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageRoute, options?: { categoryFilter?: string }) => void;
  onScrollToTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onScrollToTop }) => {
  return (
    <footer className="bg-[#27251F] text-white border-t-4 border-[#FFC72C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFC72C] rounded-sm"
            >
              <BrandMark variant="dark" />
            </button>
            <p className="text-sm text-white/75 leading-relaxed max-w-xs">
              Serving 100% British and Irish beef, RSPCA Assured free-range eggs, and freshly ground McCafé® coffee across over 1,400 UK &amp; Ireland restaurants since 1974.
            </p>
          </div>

          {/* Menu Pages */}
          <div>
            <h3 className="font-display text-sm font-bold text-[#FFC72C] mb-4">
              Menu Sections
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="text-white/80 hover:text-[#FFC72C] transition-colors cursor-pointer"
                >
                  Full UK Menu
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('burgers-wraps')}
                  className="text-white/80 hover:text-[#FFC72C] transition-colors cursor-pointer"
                >
                  Burgers &amp; Wraps
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('chicken-sides')}
                  className="text-white/80 hover:text-[#FFC72C] transition-colors cursor-pointer"
                >
                  Chicken, Sides &amp; Snacks
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('drinks-desserts')}
                  className="text-white/80 hover:text-[#FFC72C] transition-colors cursor-pointer"
                >
                  Drinks &amp; Desserts
                </button>
              </li>
            </ul>
          </div>

          {/* Menu Highlights */}
          <div>
            <h3 className="font-display text-sm font-bold text-[#FFC72C] mb-4">
              Dietary &amp; Times
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('menu', { categoryFilter: 'breakfast' })}
                  className="text-white/80 hover:text-[#FFC72C] transition-colors cursor-pointer"
                >
                  Breakfast (Until 11:00am)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('menu', { categoryFilter: 'happy-meal' })}
                  className="text-white/80 hover:text-[#FFC72C] transition-colors cursor-pointer"
                >
                  Happy Meal®
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('menu', { categoryFilter: 'saver' })}
                  className="text-white/80 hover:text-[#FFC72C] transition-colors cursor-pointer"
                >
                  Saver Menu®
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('menu', { categoryFilter: 'vegan' })}
                  className="text-white/80 hover:text-[#FFC72C] transition-colors cursor-pointer"
                >
                  Vegetarian &amp; Vegan Options
                </button>
              </li>
            </ul>
          </div>

          {/* About & Back to Top */}
          <div>
            <h3 className="font-display text-sm font-bold text-[#FFC72C] mb-4">
              Our Company
            </h3>
            <ul className="space-y-2.5 text-sm mb-6">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-white/80 hover:text-[#FFC72C] transition-colors cursor-pointer"
                >
                  History &amp; 1974 Woolwich
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-white/80 hover:text-[#FFC72C] transition-colors cursor-pointer"
                >
                  British &amp; Irish Sourcing
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-white/80 hover:text-[#FFC72C] transition-colors cursor-pointer"
                >
                  Plan for Change Sustainability
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-white/80 hover:text-[#FFC72C] transition-colors cursor-pointer"
                >
                  UK Contact &amp; Customer Care
                </button>
              </li>
            </ul>

            <button
              type="button"
              onClick={onScrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold bg-[#FFC72C] text-[#27251F] hover:bg-white transition-colors rounded-md cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
              <span>Back to top</span>
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/65">
          <p>
            Guide prices and nutritional figures reflect standard UK high-street menu data. Regional and franchise pricing may vary.
          </p>
          <p className="whitespace-nowrap shrink-0">
            © 2026 McDonald&apos;s UK Showcase Project
          </p>
        </div>
      </div>
    </footer>
  );
};
