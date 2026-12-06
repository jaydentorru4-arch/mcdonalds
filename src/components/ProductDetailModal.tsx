import React, { useEffect, useState } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { MenuItem, MENU_ITEMS } from '../data/menuData';
import { MenuIllustration } from './MenuIllustration';

interface ProductDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onSelectItem: (item: MenuItem) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  item,
  onClose,
  onSelectItem,
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const relatedItems = MENU_ITEMS.filter(
    (other) => other.category === item.category && other.id !== item.id
  ).slice(0, 3);

  const showPhoto = Boolean(item.image || item.imagePair) && !imgError;

  const metaParts: string[] = [item.subCategory, item.availability];
  if (item.dietary.length > 0) {
    metaParts.push(item.dietary.join(' / '));
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#27251F]/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-md shadow-2xl border border-[#27251F]/15"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-md bg-white text-[#27251F] border border-[#27251F]/15 hover:bg-[#DA291C] hover:text-white hover:border-[#DA291C] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#DA291C]"
          aria-label="Close product details"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left Visual Column */}
          <div className="bg-[#F7F6F3] flex items-center justify-center min-h-[260px] md:min-h-[380px] border-b md:border-b-0 md:border-r border-[#27251F]/10 overflow-hidden">
            {showPhoto ? (
              item.imagePair ? (
                <div className="grid grid-cols-2 gap-2 w-full h-full p-4 bg-white">
                  {item.imagePair.map((src, index) => (
                    <img
                      key={index}
                      src={src}
                      alt={`${item.name} photo ${index + 1}`}
                      onError={() => setImgError(true)}
                      className="w-full h-full min-w-0 object-contain"
                    />
                  ))}
                </div>
              ) : (
                <img
                  src={item.image ?? ''}
                  alt={item.name}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-contain bg-white p-4"
                />
              )
            ) : (
              <div className="w-full h-72 flex items-center justify-center p-8">
                <MenuIllustration kind={item.illustration} title={item.name} />
              </div>
            )}
          </div>

          {/* Right Product Info Column */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#DA291C] mb-2">
                {metaParts.join(' · ')}
              </p>

              <h2
                id="product-modal-title"
                className="font-display text-2xl sm:text-3xl font-black text-[#27251F] leading-tight mb-3 pr-10"
              >
                {item.name}
              </h2>

              <div className="flex items-baseline gap-4 mb-4 pb-4 border-b border-[#27251F]/10">
                <span className="text-2xl font-extrabold text-[#27251F] tabular-nums">
                  {item.price}
                </span>
                <span className="text-sm font-semibold text-[#27251F]/65 tabular-nums">
                  {item.calories} kcal
                </span>
              </div>

              <p className="text-sm sm:text-base text-[#27251F]/80 leading-relaxed mb-5">
                {item.description}
              </p>

              {item.mealOption && (
                <div className="mb-5 p-3.5 bg-[#FFC72C]/25 border border-[#FFC72C] rounded-sm text-xs sm:text-sm font-semibold text-[#27251F]">
                  {item.mealOption}
                </div>
              )}

              {/* Nutrition Table */}
              <div className="mb-5">
                <h3 className="font-display text-sm font-bold text-[#27251F] mb-2.5">
                  Nutrition Summary (Per Serving)
                </h3>
                <div className="grid grid-cols-4 gap-2 text-center border border-[#27251F]/12 rounded-sm p-3 bg-[#F7F6F3]">
                  <div>
                    <div className="text-xs text-[#27251F]/65">Energy</div>
                    <div className="text-sm font-bold text-[#27251F] tabular-nums">
                      {item.nutrition.energyKcal} kcal
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#27251F]/65">Fat</div>
                    <div className="text-sm font-bold text-[#27251F] tabular-nums">
                      {item.nutrition.fatG}g
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#27251F]/65">Carbs</div>
                    <div className="text-sm font-bold text-[#27251F] tabular-nums">
                      {item.nutrition.carbsG}g
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#27251F]/65">Protein</div>
                    <div className="text-sm font-bold text-[#27251F] tabular-nums">
                      {item.nutrition.proteinG}g
                    </div>
                  </div>
                </div>
                <p className="mt-2 text-xs text-[#27251F]/65 tabular-nums">
                  Saturates: {item.nutrition.saturatesG}g · Sugars: {item.nutrition.sugarsG}g · Salt: {item.nutrition.saltG}g
                </p>
              </div>

              {/* Allergens */}
              <div className="text-xs text-[#27251F]/75">
                <span className="font-bold text-[#27251F]">Allergen Information: </span>
                {item.allergens.join(', ')}. Prepared in busy kitchens where allergens may be present.
              </div>
            </div>
          </div>
        </div>

        {/* Related Items Strip */}
        {relatedItems.length > 0 && (
          <div className="border-t border-[#27251F]/10 px-6 sm:px-8 py-5 bg-[#F7F6F3]">
            <h3 className="font-display text-sm font-bold text-[#27251F] mb-3">
              More from {item.subCategory === 'Limited-Time' ? 'Menu' : item.subCategory}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {relatedItems.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectItem(rel)}
                  className="flex items-center justify-between gap-2 p-3 bg-white border border-[#27251F]/12 rounded-sm hover:border-[#DA291C] text-left transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#27251F] truncate">
                      {rel.name}
                    </div>
                    <div className="text-xs text-[#27251F]/65 tabular-nums">
                      {rel.price} · {rel.calories} kcal
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#DA291C] shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
