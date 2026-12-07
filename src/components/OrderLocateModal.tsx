import React, { useEffect, useState } from 'react';
import { X, MapPin, ArrowRight } from 'lucide-react';
import { PageRoute } from './Navbar';

interface OrderLocateModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (page: PageRoute, options?: { categoryFilter?: string; focusSearch?: boolean }) => void;
}

const UK_LOCATIONS = [
  {
    city: 'London — Woolwich',
    address: '56–58 Powis Street, Woolwich, SE18 6LQ',
    hours: 'Open 06:00 – 23:00 · Dine-In, Takeaway & McDelivery®',
  },
  {
    city: 'London — Oxford Street',
    address: '291 Oxford Street, London, W1C 2DT',
    hours: 'Open 06:00 – 00:00 · Kiosk Ordering & McDelivery®',
  },
  {
    city: 'Manchester — Piccadilly',
    address: '13 Oxford Street, Manchester, M1 5AN',
    hours: 'Open 24 Hours · Dine-In, McCafé® & McDelivery®',
  },
  {
    city: 'Birmingham — Cherry Street',
    address: '45 Cherry Street, Birmingham, B2 5AL',
    hours: 'Open 06:00 – 23:30 · Click & Serve & McDelivery®',
  },
  {
    city: 'Edinburgh — Princes Street',
    address: '137 Princes Street, Edinburgh, EH2 4BL',
    hours: 'Open 06:00 – 23:00 · Dine-In & McDelivery®',
  },
  {
    city: 'Cardiff — Queen Street',
    address: '12–14 Queen Street, Cardiff, CF10 2BU',
    hours: 'Open 06:00 – 23:00 · Dine-In & McDelivery®',
  },
];

export const OrderLocateModal: React.FC<OrderLocateModalProps> = ({
  open,
  onClose,
  onNavigate,
}) => {
  const [cityQuery, setCityQuery] = useState('');
  const [selectedChannel, setSelectedChannel] = useState<'app' | 'mcdelivery' | 'drivethru'>('app');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const filteredLocations = UK_LOCATIONS.filter((loc) =>
    `${loc.city} ${loc.address}`.toLowerCase().includes(cityQuery.trim().toLowerCase())
  );

  const handleGoToMenu = (filter?: string) => {
    onClose();
    onNavigate('menu', { categoryFilter: filter });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#27251F]/70"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-[4px] shadow-2xl border border-[#27251F]/15 p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-[4px] text-[#27251F] hover:bg-[#27251F]/5 cursor-pointer"
          aria-label="Close Order Now modal"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-xs font-bold text-[#DA291C] mb-1.5">
          McDonald&apos;s UK · Ordering &amp; Restaurant Times
        </p>
        <h2
          id="order-modal-title"
          className="font-display text-2xl sm:text-3xl font-extrabold text-[#27251F] mb-2 pr-8"
        >
          How to Order in the UK
        </h2>
        <p className="text-sm text-[#27251F]/75 mb-6">
          Breakfast is served daily until 11:00am. Main Menu is available from 11:00am across 1,400+ UK &amp; Ireland restaurants.
        </p>

        {/* Ordering Channel Tabs */}
        <div className="flex flex-wrap gap-2 mb-5" role="tablist" aria-label="Ordering channels">
          <button
            type="button"
            role="tab"
            aria-selected={selectedChannel === 'app'}
            onClick={() => setSelectedChannel('app')}
            className={`px-4 py-2 text-xs font-bold rounded-[4px] cursor-pointer transition-colors ${
              selectedChannel === 'app'
                ? 'bg-[#FFC72C] text-[#27251F]'
                : 'bg-[#F7F6F3] text-[#27251F]/80 hover:text-[#27251F]'
            }`}
          >
            McDonald&apos;s App &amp; Rewards
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={selectedChannel === 'mcdelivery'}
            onClick={() => setSelectedChannel('mcdelivery')}
            className={`px-4 py-2 text-xs font-bold rounded-[4px] cursor-pointer transition-colors ${
              selectedChannel === 'mcdelivery'
                ? 'bg-[#FFC72C] text-[#27251F]'
                : 'bg-[#F7F6F3] text-[#27251F]/80 hover:text-[#27251F]'
            }`}
          >
            McDelivery®
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={selectedChannel === 'drivethru'}
            onClick={() => setSelectedChannel('drivethru')}
            className={`px-4 py-2 text-xs font-bold rounded-[4px] cursor-pointer transition-colors ${
              selectedChannel === 'drivethru'
                ? 'bg-[#FFC72C] text-[#27251F]'
                : 'bg-[#F7F6F3] text-[#27251F]/80 hover:text-[#27251F]'
            }`}
          >
            Drive-Thru &amp; Click &amp; Serve
          </button>
        </div>

        <div className="p-4 bg-[#F7F6F3] rounded-[4px] border border-[#27251F]/10 text-sm text-[#27251F]/85 leading-relaxed mb-6">
          {selectedChannel === 'app' && (
            <p>
              <strong>MyMcDonald&apos;s Rewards:</strong> Order ahead for collection, table service, or Drive-Thru on the McDonald&apos;s UK App and earn <strong>100 points for every £1 spent</strong> (1 point per 1p) toward free menu favourites.
            </p>
          )}
          {selectedChannel === 'mcdelivery' && (
            <p>
              <strong>McDelivery®:</strong> Available across the UK via the McDonald&apos;s App, Uber Eats, Just Eat, and Deliveroo. Menu prices and delivery fees vary by restaurant and partner.
            </p>
          )}
          {selectedChannel === 'drivethru' && (
            <p>
              <strong>Drive-Thru &amp; In-Store Kiosks:</strong> Order at digital touchscreens inside participating restaurants or pull into a Drive-Thru / Click &amp; Serve bay for direct car-side delivery.
            </p>
          )}
        </div>

        {/* UK Restaurant Finder Preview */}
        <div className="mb-6">
          <label htmlFor="uk-location-search" className="block text-xs font-bold text-[#27251F] mb-2">
            Find Featured UK Restaurants (City or Postcode)
          </label>
          <input
            id="uk-location-search"
            type="search"
            value={cityQuery}
            onChange={(e) => setCityQuery(e.target.value)}
            placeholder="Search London, Woolwich, Manchester, Edinburgh..."
            className="w-full h-10 px-3.5 bg-white border border-[#27251F]/20 rounded-[4px] text-sm text-[#27251F] focus:outline-none focus:border-[#DA291C] mb-3"
          />

          <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
            {filteredLocations.length === 0 ? (
              <p className="text-xs text-[#27251F]/65 py-2">
                No matching featured restaurant found. Try London, Manchester, Birmingham, Edinburgh, or Cardiff.
              </p>
            ) : (
              filteredLocations.map((loc) => (
                <div
                  key={loc.city}
                  className="p-3 border border-[#27251F]/12 rounded-[4px] flex items-start gap-3"
                >
                  <MapPin className="w-4 h-4 text-[#DA291C] mt-0.5 shrink-0" aria-hidden="true" />
                  <div className="text-xs">
                    <div className="font-bold text-[#27251F]">{loc.city}</div>
                    <div className="text-[#27251F]/70">{loc.address}</div>
                    <div className="text-[#27251F]/65 mt-0.5 tabular-nums">{loc.hours}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#27251F]/10">
          <button
            type="button"
            onClick={() => handleGoToMenu('all')}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold bg-[#FFC72C] text-[#27251F] hover:bg-[#DA291C] hover:text-white transition-colors rounded-[4px] cursor-pointer"
          >
            <span>Browse Full UK Menu</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => handleGoToMenu('breakfast')}
            className="px-4 py-2.5 text-sm font-bold border border-[#27251F]/25 text-[#27251F] hover:border-[#DA291C] hover:text-[#DA291C] transition-colors rounded-[4px] cursor-pointer"
          >
            Breakfast (Until 11am)
          </button>
        </div>
      </div>
    </div>
  );
};
