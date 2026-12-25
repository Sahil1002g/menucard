import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen } from 'lucide-react';
import { BookPageDescriptor } from '../utils/paginate';

interface ThumbnailsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  pages: BookPageDescriptor[];
  currentPage: number;
  onSelectPage: (index: number) => void;
}

export const ThumbnailsDrawer: React.FC<ThumbnailsDrawerProps> = ({
  isOpen,
  onClose,
  pages,
  currentPage,
  onSelectPage,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-5"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.24 }}
            className="w-full max-w-[780px] rounded-t-[16px] border border-[#D4A857]/45 bg-[#120F0C] p-4 text-[#FAF6EE] shadow-[0_24px_60px_rgba(0,0,0,0.75)] sm:rounded-[14px] sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#B8913A]/25 pb-2.5">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-[#D4B46A]" />
                <div>
                  <h3 className="font-display text-[17px] font-semibold text-[#FAF7F0]">
                    Book Pages ({pages.length})
                  </h3>
                  <p className="font-body text-[10px] text-[#FAF7F0]/70">
                    Tap any chapter or continuation page to jump directly
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close thumbnails"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#B8913A]/35 text-[#D4B46A] hover:bg-[#B8913A]/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overlay-scroll grid max-h-[58vh] grid-cols-2 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-3 md:grid-cols-4">
              {pages.map((page, index) => {
                const isActive = currentPage === index;
                const isCover = page.type === 'cover' || page.type === 'back-cover';

                return (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => {
                      onSelectPage(index);
                      onClose();
                    }}
                    className={`flex cursor-pointer flex-col overflow-hidden rounded-[6px] border p-2.5 text-left transition-all ${
                      isActive
                        ? 'border-[#D4A857] bg-[#D4A857]/20 ring-1 ring-[#D4A857]'
                        : isCover
                        ? 'border-[#D4A857]/55 bg-[#1A1510] hover:border-[#F0D594]'
                        : 'border-[#B88F42]/30 bg-[#FAF6EE] text-[#1E1A16] hover:border-[#D4A857]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-1.5 py-[1px] font-display text-[9px] font-semibold tabular-nums ${
                          isActive
                            ? 'bg-[#C2552D] text-[#FAF7F0]'
                            : isCover
                            ? 'bg-[#B8913A]/25 text-[#D4B46A]'
                            : 'bg-[#173D2B]/10 text-[#173D2B]'
                        }`}
                      >
                        {String(page.pageNumber).padStart(2, '0')}
                      </span>
                      {page.items && (
                        <span
                          className={`font-body text-[8px] ${
                            isActive ? 'text-[#FAF7F0]/80' : 'text-[#525954]'
                          }`}
                        >
                          {page.items.length} items
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-1.5 line-clamp-2 font-display text-[11.5px] font-semibold leading-tight ${
                        isActive || isCover ? 'text-[#FAF7F0]' : 'text-[#173D2B]'
                      }`}
                    >
                      {page.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
