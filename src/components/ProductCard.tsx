import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  MenuItem,
  HERO_IMAGE,
  BURGER_SPOTLIGHT_IMAGE,
  CHICKEN_SPOTLIGHT_IMAGE,
  DRINKS_DESSERTS_IMAGE,
  BREAKFAST_SOURCING_IMAGE,
  FRIES_SIDES_IMAGE,
} from '../data/menuData';
import { MenuIllustration } from './MenuIllustration';

interface ProductCardProps {
  item: MenuItem;
  onSelect: (item: MenuItem) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ item, onSelect }) => {
  const [imgError, setImgError] = useState(false);

  const metaParts: string[] = [item.availability];
  if (item.isSaverMenu) {
    metaParts.push('Saver Menu');
  }
  if (item.dietary.includes('Vegan')) {
    metaParts.push('Vegan');
  } else if (item.dietary.includes('Vegetarian')) {
    metaParts.push('Vegetarian');
  }
  metaParts.push(`${item.calories} kcal`);

  const categoryImage = item.category === 'burgers-wraps'
    ? BURGER_SPOTLIGHT_IMAGE
    : item.category === 'chicken-sides'
      ? CHICKEN_SPOTLIGHT_IMAGE || FRIES_SIDES_IMAGE
      : item.category === 'drinks-desserts'
        ? DRINKS_DESSERTS_IMAGE
        : item.category === 'breakfast'
          ? BREAKFAST_SOURCING_IMAGE
          : HERO_IMAGE;
  const imageSource = item.image || categoryImage;
  const showPhoto = !imgError;

  return (
    <article className="group flex flex-col bg-white border border-[#27251F]/12 rounded-md overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-[#27251F]/25">
      <button
        type="button"
        onClick={() => onSelect(item)}
        className="flex flex-col flex-1 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#DA291C]"
        aria-label={`View details for ${item.name}`}
      >
        {/* Visual Media Slot (4:3) */}
        <div className="relative aspect-[4/3] w-full bg-[#F7F6F3] overflow-hidden border-b border-[#27251F]/8">
          {showPhoto ? (
            <img
              src={imageSource}
              alt={item.name}
              loading="lazy"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <MenuIllustration kind={item.illustration} title={item.name} />
          )}

          {item.availability === 'Limited-Time' && (
            <div className="absolute top-3 left-3 bg-[#DA291C] text-white text-[11px] font-bold px-2.5 py-1 rounded-sm tracking-wide">
              Limited-Time
            </div>
          )}
          {item.availability === 'Until 11:00am' && (
            <div className="absolute top-3 left-3 bg-[#27251F] text-[#FFC72C] text-[11px] font-bold px-2.5 py-1 rounded-sm tracking-wide">
              Until 11:00am
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="flex flex-col flex-1 p-5">
          {/* Unboxed Metadata Line */}
          <p className="text-xs font-medium text-[#27251F]/65 mb-1.5 tabular-nums">
            {metaParts.join(' · ')}
          </p>

          <h3 className="font-display text-lg font-extrabold text-[#27251F] group-hover:text-[#DA291C] transition-colors leading-snug mb-2">
            {item.name}
          </h3>

          <p className="text-sm text-[#27251F]/75 leading-relaxed line-clamp-2 mb-4 flex-1">
            {item.description}
          </p>

          <div className="pt-3 border-t border-[#27251F]/10 flex items-center justify-between gap-3">
            <span className="text-base font-bold text-[#27251F] tabular-nums">
              {item.price}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#DA291C] group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0">
              <span>View details</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </button>
    </article>
  );
};
