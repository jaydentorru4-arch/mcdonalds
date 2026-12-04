import React, { useState, useEffect } from 'react';
import { Menu, X, Search } from 'lucide-react';
import { BrandMark } from './BrandMark';

export type PageRoute =
  | 'home'
  | 'menu'
  | 'burgers-wraps'
  | 'chicken-sides'
  | 'drinks-desserts'
  | 'about';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, options?: { focusSearch?: boolean }) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'burgers-wraps', label: 'Burgers & Wraps' },
  { id: 'chicken-sides', label: 'Chicken & Sides' },
  { id: 'drinks-desserts', label: 'Drinks & Desserts' },
  { id: 'about', label: 'About Us' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (page: PageRoute, focusSearch = false) => {
    setMobileMenuOpen(false);
    onNavigate(page, { focusSearch });
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#27251F]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Mark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DA291C] rounded-sm cursor-pointer shrink-0"
          aria-label="McDonald's UK Home"
        >
          <BrandMark />
        </button>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          className="hidden lg:flex items-center gap-6 xl:gap-8"
          aria-label="Primary Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DA291C] ${
                  isActive
                    ? 'text-[#DA291C]'
                    : 'text-[#27251F] hover:text-[#DA291C]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute left-0 right-0 bottom-0 h-[3px] bg-[#DA291C]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('menu', true)}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-bold bg-[#FFC72C] text-[#27251F] hover:bg-[#DA291C] hover:text-white transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27251F]"
          >
            <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Search Menu</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#27251F] hover:bg-[#27251F]/5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#DA291C]"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          className="lg:hidden bg-white border-t border-[#27251F]/10 px-4 py-4 space-y-1 shadow-lg"
          aria-label="Mobile Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 min-h-[44px] flex items-center justify-between text-base font-semibold rounded-md transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#DA291C] text-white'
                    : 'text-[#27251F] hover:bg-[#27251F]/5'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="text-xs font-bold text-[#FFC72C]">Active</span>
                )}
              </button>
            );
          })}

          <div className="pt-3 border-t border-[#27251F]/10">
            <button
              type="button"
              onClick={() => handleNavClick('menu', true)}
              className="w-full min-h-[44px] flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold bg-[#FFC72C] text-[#27251F] rounded-md cursor-pointer"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span>Search Full Menu</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
