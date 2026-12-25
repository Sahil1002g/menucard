import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart } from 'lucide-react';
import { CategoryId, MenuItem } from '../config/menuData';
import { dishBadges } from '../config/badges';
import { restaurantConfig } from '../config/restaurant';
import { FoodImage } from './FoodImage';

interface DishPhotoModalProps {
  dish: MenuItem | null;
  categoryId?: CategoryId;
  isFavourite: boolean;
  onToggleFavourite: (slug: string) => void;
  onClose: () => void;
}

export const DishPhotoModal: React.FC<DishPhotoModalProps> = ({
  dish,
  categoryId = 'indian-main-course',
  isFavourite,
  onToggleFavourite,
  onClose,
}) => {
  const badge = dish ? dishBadges[dish.slug] : undefined;

  return (
    <AnimatePresence>
      {dish && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/72 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.22 }}
            className="w-full max-w-[400px] overflow-hidden rounded-[12px] border border-[#B8913A]/50 bg-[#FAF7F0] text-[#1F2421] shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <FoodImage
                src={dish.image}
                alt={dish.name}
                categoryId={categoryId}
                aspectClass="aspect-[4/3]"
                className="rounded-none border-x-0 border-t-0"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close photo"
                className="absolute top-3 right-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#173D2B]/85 text-[#FAF7F0] backdrop-blur-sm transition-colors hover:bg-[#173D2B]"
              >
                <X className="h-4 w-4" />
              </button>
              {badge && (
                <span className="absolute top-3 left-3 rounded-full bg-[#C2552D] px-2.5 py-0.5 font-body text-[9px] font-semibold uppercase tracking-[0.12em] text-[#FAF7F0] shadow">
                  {badge}
                </span>
              )}
            </div>

            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-[13px] w-[13px] shrink-0 items-center justify-center rounded-[2px] border border-[#2E7D32]">
                    <span className="h-[6px] w-[6px] rounded-full bg-[#2E7D32]" />
                  </span>
                  <h3 className="font-display text-[20px] font-semibold leading-snug text-[#173D2B]">
                    {dish.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleFavourite(dish.slug)}
                  aria-label="Toggle favourite"
                  className="cursor-pointer rounded-full border border-[#B8913A]/35 p-1.5 text-[#B8913A] transition-colors hover:border-[#C2552D] hover:text-[#C2552D]"
                >
                  <Heart
                    className={`h-4 w-4 ${isFavourite ? 'fill-[#C2552D] text-[#C2552D]' : ''}`}
                  />
                </button>
              </div>

              <p className="mt-2 font-body text-[13px] leading-relaxed text-[#525954]">
                {dish.description}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-[#B8913A]/25 pt-3">
                <span className="font-body text-[10px] uppercase tracking-[0.16em] text-[#525954]">
                  Pure Vegetarian
                </span>
                {dish.halfFull ? (
                  <span className="font-body text-[13px] font-semibold tabular-nums text-[#173D2B]">
                    {dish.halfFull.halfLabel} {restaurantConfig.currency}
                    {dish.halfFull.half} · {dish.halfFull.fullLabel} {restaurantConfig.currency}
                    {dish.halfFull.full}
                  </span>
                ) : (
                  <span className="font-body text-[16px] font-bold tabular-nums text-[#173D2B]">
                    {restaurantConfig.currency}
                    {dish.price}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
