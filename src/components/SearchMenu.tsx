import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight, Heart } from 'lucide-react';
import { SearchableEntry } from '../utils/paginate';
import { dishBadges } from '../config/badges';
import { restaurantConfig } from '../config/restaurant';

interface SearchMenuProps {
  isOpen: boolean;
  onClose: () => void;
  entries: SearchableEntry[];
  favourites: string[];
  onToggleFavourite: (slug: string) => void;
  onSelectDish: (pageIndex: number, slug: string) => void;
}

export const SearchMenu: React.FC<SearchMenuProps> = ({
  isOpen,
  onClose,
  entries,
  favourites,
  onToggleFavourite,
  onSelectDish,
}) => {
  const [query, setQuery] = useState('');
  const [onlyFavourites, setOnlyFavourites] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    } else {
      setQuery('');
      setOnlyFavourites(false);
    }
  }, [isOpen]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((entry) => {
      if (onlyFavourites && !favourites.includes(entry.slug)) return false;
      if (!q) return true;
      const badge = dishBadges[entry.slug] || '';
      return (
        entry.name.toLowerCase().includes(q) ||
        entry.description.toLowerCase().includes(q) ||
        entry.categoryTitle.toLowerCase().includes(q) ||
        badge.toLowerCase().includes(q)
      );
    });
  }, [entries, query, onlyFavourites, favourites]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/72 px-3 pt-12 backdrop-blur-sm sm:px-4 sm:pt-18"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-[540px] overflow-hidden rounded-[12px] border border-[#B8913A]/45 bg-[#FAF7F0] text-[#1F2421] shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Input row */}
            <div className="flex items-center gap-2.5 border-b border-[#B8913A]/25 px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-[#173D2B]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search any dish, category or badge…"
                className="w-full bg-transparent font-body text-[13.5px] text-[#1F2421] placeholder:text-[#525954]/70 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#525954] transition-colors hover:bg-[#B8913A]/15 hover:text-[#173D2B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Filter bar */}
            <div className="flex items-center gap-2 border-b border-[#B8913A]/15 bg-[#F2ECE0]/80 px-4 py-2">
              <button
                type="button"
                onClick={() => setOnlyFavourites(false)}
                className={`cursor-pointer rounded-full px-3 py-1 font-body text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                  !onlyFavourites
                    ? 'bg-[#173D2B] text-[#FAF7F0]'
                    : 'border border-[#B8913A]/30 bg-white/70 text-[#525954]'
                }`}
              >
                All ({entries.length})
              </button>
              <button
                type="button"
                onClick={() => setOnlyFavourites(true)}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 font-body text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                  onlyFavourites
                    ? 'bg-[#C2552D] text-[#FAF7F0]'
                    : 'border border-[#B8913A]/30 bg-white/70 text-[#525954]'
                }`}
              >
                <Heart className="h-3 w-3" />
                Favourites ({favourites.length})
              </button>
              <span className="ml-auto font-body text-[10px] text-[#525954]">
                {filtered.length} shown
              </span>
            </div>

            {/* Result list */}
            <div className="overlay-scroll max-h-[56vh] divide-y divide-[#B8913A]/15 overflow-y-auto px-2 py-1.5">
              {filtered.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="font-display text-[16px] italic text-[#173D2B]">
                    {onlyFavourites ? 'No favourites saved yet' : `No dishes matched “${query}”`}
                  </p>
                  <p className="mt-1 font-body text-[11px] text-[#525954]">
                    {onlyFavourites
                      ? 'Tap the heart icon next to any dish to bookmark it.'
                      : 'Try Paneer, Biryani, Shewga, Sizzler, or Rabdi.'}
                  </p>
                </div>
              ) : (
                filtered.map((entry) => {
                  const badge = dishBadges[entry.slug];
                  const isFav = favourites.includes(entry.slug);
                  return (
                    <div
                      key={`${entry.pageIndex}-${entry.slug}`}
                      className="flex items-center gap-2 rounded-[6px] px-2.5 py-2 transition-colors hover:bg-[#B8913A]/10"
                    >
                      <span className="inline-flex h-[11px] w-[11px] shrink-0 items-center justify-center rounded-[2px] border border-[#2E7D32]">
                        <span className="h-[5px] w-[5px] rounded-full bg-[#2E7D32]" />
                      </span>

                      <button
                        type="button"
                        onClick={() => {
                          onSelectDish(entry.pageIndex, entry.slug);
                          onClose();
                        }}
                        className="min-w-0 flex-1 cursor-pointer text-left"
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="truncate font-body text-[12.5px] font-semibold text-[#1F2421]">
                            {entry.name}
                          </span>
                          {badge && (
                            <span className="hidden rounded-full bg-[#C2552D]/12 px-1.5 py-[1px] font-body text-[7.5px] font-semibold uppercase tracking-[0.08em] text-[#C2552D] sm:inline">
                              {badge}
                            </span>
                          )}
                        </div>
                        <p className="truncate font-body text-[10px] text-[#525954]">
                          {entry.description}
                        </p>
                        <span className="font-body text-[9.5px] font-medium text-[#173D2B]">
                          Page {String(entry.pageNumber).padStart(2, '0')} · {entry.categoryTitle}
                        </span>
                      </button>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <span className="font-body text-[11.5px] font-semibold tabular-nums text-[#173D2B]">
                          {entry.halfFull
                            ? `${restaurantConfig.currency}${entry.halfFull.half}/${entry.halfFull.full}`
                            : `${restaurantConfig.currency}${entry.price}`}
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleFavourite(entry.slug)}
                          aria-label="Toggle favourite"
                          className="cursor-pointer p-1 text-[#B8913A] hover:text-[#C2552D]"
                        >
                          <Heart className={`h-3.5 w-3.5 ${isFav ? 'fill-[#C2552D] text-[#C2552D]' : ''}`} />
                        </button>
                        <ArrowRight className="h-3.5 w-3.5 text-[#B8913A]" />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
