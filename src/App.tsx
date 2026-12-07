import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Navbar, PageRoute } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { OrderLocateModal } from './components/OrderLocateModal';
import { MenuItem } from './data/menuData';
import { HomePage } from './pages/HomePage';
import { FullMenuPage } from './pages/FullMenuPage';
import { BurgersWrapsPage } from './pages/BurgersWrapsPage';
import { ChickenSidesPage } from './pages/ChickenSidesPage';
import { DrinksDessertsPage } from './pages/DrinksDessertsPage';
import { AboutPage } from './pages/AboutPage';

const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  menu: '/menu',
  'burgers-wraps': '/burgers-wraps',
  'chicken-sides': '/chicken-sides',
  'drinks-desserts': '/drinks-desserts',
  about: '/about',
};

function parseRouteFromLocation(): PageRoute {
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
  switch (path) {
    case '/menu':
      return 'menu';
    case '/burgers-wraps':
      return 'burgers-wraps';
    case '/chicken-sides':
      return 'chicken-sides';
    case '/drinks-desserts':
      return 'drinks-desserts';
    case '/about':
      return 'about';
    default:
      return 'home';
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    parseRouteFromLocation()
  );
  const [menuCategoryFilter, setMenuCategoryFilter] = useState<string | undefined>(
    undefined
  );
  const [focusMenuSearch, setFocusMenuSearch] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [showFloatingTop, setShowFloatingTop] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(parseRouteFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = useCallback(
    (
      page: PageRoute,
      options?: { focusSearch?: boolean; categoryFilter?: string }
    ) => {
      setCurrentPage(page);
      setMenuCategoryFilter(options?.categoryFilter);
      setFocusMenuSearch(Boolean(options?.focusSearch));

      const targetPath = ROUTE_PATHS[page];
      if (window.location.pathname !== targetPath) {
        window.history.pushState({}, '', targetPath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleScrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'menu':
        return (
          <FullMenuPage
            initialFilter={menuCategoryFilter}
            shouldFocusSearch={focusMenuSearch}
            onSearchFocused={() => setFocusMenuSearch(false)}
            onSelectItem={setSelectedItem}
          />
        );
      case 'burgers-wraps':
        return <BurgersWrapsPage onSelectItem={setSelectedItem} />;
      case 'chicken-sides':
        return <ChickenSidesPage onSelectItem={setSelectedItem} />;
      case 'drinks-desserts':
        return <DrinksDessertsPage onSelectItem={setSelectedItem} />;
      case 'about':
        return <AboutPage />;
      case 'home':
      default:
        return (
          <HomePage
            onNavigate={handleNavigate}
            onSelectItem={setSelectedItem}
            onOpenOrderModal={() => setOrderModalOpen(true)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#27251F]">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenOrderModal={() => setOrderModalOpen(true)}
      />

      <main className="flex-1">{renderPage()}</main>

      <Footer
        onNavigate={handleNavigate}
        onOpenOrderModal={() => setOrderModalOpen(true)}
        onScrollToTop={handleScrollToTop}
      />

      {showFloatingTop && (
        <button
          type="button"
          onClick={handleScrollToTop}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-30 w-11 h-11 flex items-center justify-center rounded-[4px] bg-[#27251F] text-[#FFC72C] border border-[#FFC72C] shadow-lg hover:bg-[#DA291C] hover:text-white hover:border-[#DA291C] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DA291C]"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </button>
      )}

      <ProductDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onSelectItem={setSelectedItem}
      />

      <OrderLocateModal
        open={orderModalOpen}
        onClose={() => setOrderModalOpen(false)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
