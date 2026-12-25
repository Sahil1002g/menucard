import React from 'react';
import { Camera, Heart } from 'lucide-react';
import { MenuItem } from '../config/menuData';
import { dishBadges } from '../config/badges';
import { restaurantConfig } from '../config/restaurant';

interface FoodItemProps {
  item: MenuItem;
  isHighlighted?: boolean;
  isFavourite: boolean;
  onToggleFavourite: (slug: string) => void;
  onViewPhoto: (item: MenuItem) => void;
}

export const FoodItem: React.FC<FoodItemProps> = ({
  item,
  isHighlighted = false,
  isFavourite,
  onToggleFavourite,
  onViewPhoto,
}) => {
  const badge = dishBadges[item.slug];

  return (
    <div
      id={`dish-${item.slug}`}
      className={`group flex items-start gap-2 px-1.5 py-[5px] -mx-1.5 transition-colors duration-200 ${
        isHighlighted
          ? 'dish-highlighted'
          : 'rounded-[4px] hover:bg-[#B8913A]/[0.06]'
      }`}
    >
      {/* Green Pure Veg Indicator */}
      <span
        title="Pure Veg"
        aria-label="Pure Veg"
        className="mt-[3px] inline-flex h-[11px] w-[11px] shrink-0 items-center justify-center rounded-[2px] border border-[#2E7D32]"
      >
        <span className="h-[5px] w-[5px] rounded-full bg-[#2E7D32]" />
      </span>

      {/* Center: Name, badge, description */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onViewPhoto(item);
        }}
        className="min-w-0 flex-1 cursor-pointer text-left"
        title={`Tap to view photo of ${item.name}`}
      >
        <div className="flex items-center gap-1.5">
          <span className="truncate font-body text-[12px] font-semibold leading-tight text-[#1F2421] sm:text-[12.5px]">
            {item.name}
          </span>
          {badge && (
            <span
              className={`hidden shrink-0 rounded-full px-1.5 py-[1px] font-body text-[7.5px] font-semibold uppercase tracking-[0.08em] sm:inline-block ${
                badge === "Chef's Special"
                  ? 'bg-[#C2552D] text-[#FAF7F0]'
                  : badge === 'Best Seller'
                  ? 'bg-[#173D2B]/12 text-[#173D2B]'
                  : 'bg-[#B8913A]/18 text-[#7A5D1E]'
              }`}
            >
              {badge}
            </span>
          )}
          <Camera className="h-2.5 w-2.5 shrink-0 text-[#B8913A]/55 opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
        <p className="mt-[1px] truncate font-body text-[9.5px] leading-tight text-[#525954] sm:text-[10px]">
          {item.description}
        </p>
      </button>

      {/* Right: Price (tabular, right-aligned) + Favourite heart */}
      <div className="flex shrink-0 items-center gap-1.5 pt-[1px]">
        {item.halfFull ? (
          <div className="text-right font-body text-[10px] font-semibold leading-[1.2] tabular-nums text-[#173D2B]">
            <div>
              <span className="text-[8.5px] font-normal text-[#525954]">
                {item.halfFull.halfLabel}
              </span>{' '}
              {restaurantConfig.currency}
              {item.halfFull.half}
            </div>
            <div>
              <span className="text-[8.5px] font-normal text-[#525954]">
                {item.halfFull.fullLabel}
              </span>{' '}
              {restaurantConfig.currency}
              {item.halfFull.full}
            </div>
          </div>
        ) : (
          <span className="font-body text-[12px] font-semibold tabular-nums text-[#173D2B] sm:text-[12.5px]">
            {restaurantConfig.currency}
            {item.price}
          </span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavourite(item.slug);
          }}
          aria-label={isFavourite ? `Remove ${item.name} from favourites` : `Add ${item.name} to favourites`}
          className="cursor-pointer p-0.5 text-[#B8913A]/60 transition-colors hover:text-[#C2552D]"
        >
          <Heart
            className={`h-3 w-3 ${isFavourite ? 'fill-[#C2552D] text-[#C2552D]' : ''}`}
          />
        </button>
      </div>
    </div>
  );
};
