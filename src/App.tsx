import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Heart } from 'lucide-react';
import { MenuBook, MenuBookHandle } from './components/MenuBook';
import { PageNavigation } from './components/PageNavigation';
import { SearchMenu } from './components/SearchMenu';
import { ThumbnailsDrawer } from './components/ThumbnailsDrawer';
import { DishPhotoModal } from './components/DishPhotoModal';
import { PavitramLogo } from './components/PavitramLogo';
import { restaurantConfig } from './config/restaurant';
import { CategoryId, MenuItem } from './config/menuData';
import {
  buildBookPages,
  buildSearchIndex,
  computePaginationMetrics,
} from './utils/paginate';
import {
  loadFavourites,
  loadLastPage,
  loadSoundSetting,
  saveFavourites,
  saveLastPage,
  saveSoundSetting,
} from './utils/storage';

interface ViewportBookLayout {
  isPortrait: boolean;
  pageWidth: number;
  pageHeight: number;
}

function measureBookLayout(): ViewportBookLayout {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1200;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
  const isPortrait = vw < 860;
  const verticalReserve = isPortrait ? 132 : 148;

  if (isPortrait) {
    // Fits cleanly down to 360px with zero horizontal overflow
    const pageWidth = Math.min(Math.max(vw - 20, 300), 460);
    const pageHeight = Math.min(Math.max(vh - verticalReserve, 460), 660);
    return { isPortrait: true, pageWidth, pageHeight };
  }

  const maxHeight = Math.max(vh - verticalReserve, 480);
  const maxHalfWidth = Math.max((vw - 80) / 2, 340);
  let pageHeight = Math.min(maxHeight, 650);
  let pageWidth = Math.min(Math.round(pageHeight * 0.72), maxHalfWidth, 470);
  pageHeight = Math.round(pageWidth / 0.72);
  if (pageHeight > maxHeight) {
    pageHeight = maxHeight;
    pageWidth = Math.round(pageHeight * 0.72);
  }
  return { isPortrait: false, pageWidth, pageHeight };
}

export default function App() {
  const bookRef = useRef<MenuBookHandle | null>(null);
  const [layout, setLayout] = useState<ViewportBookLayout>(() => measureBookLayout());

  // Automatically re-paginate when screen dimensions change significantly
  const pages = useMemo(
    () => buildBookPages(computePaginationMetrics(layout.pageHeight, layout.pageWidth)),
    [layout.pageHeight, layout.pageWidth]
  );

  const searchEntries = useMemo(() => buildSearchIndex(pages), [pages]);

  const [currentPage, setCurrentPage] = useState<number>(() => {
    const saved = loadLastPage();
    return saved;
  });
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => loadSoundSetting()); // defaults to OFF
  const [favourites, setFavourites] = useState<string[]>(() => loadFavourites());
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [thumbnailsOpen, setThumbnailsOpen] = useState(false);
  const [highlightedSlug, setHighlightedSlug] = useState<string | null>(null);
  const [activePhoto, setActivePhoto] = useState<{
    item: MenuItem;
    categoryId: CategoryId;
  } | null>(null);

  // Clamp saved page index if total pages changed after resize
  useEffect(() => {
    if (currentPage >= pages.length) {
      setCurrentPage(0);
    }
  }, [currentPage, pages.length]);

  useEffect(() => {
    let timer: number | undefined;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        setLayout(measureBookLayout());
      }, 150);
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handlePageChange = useCallback((idx: number) => {
    setCurrentPage(idx);
    saveLastPage(idx);
  }, []);

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      saveSoundSetting(next);
      return next;
    });
  };

  const handleToggleFavourite = (slug: string) => {
    setFavourites((prev) => {
      const next = prev.includes(slug)
        ? prev.filter((s) => s !== slug)
        : [...prev, slug];
      saveFavourites(next);
      return next;
    });
  };

  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement
        .requestFullscreen()
        .then(() => setIsFullscreen(true))
        .catch(() => {});
    } else {
      document
        .exitFullscreen()
        .then(() => setIsFullscreen(false))
        .catch(() => {});
    }
  };

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const handleSelectDish = (pageIndex: number, slug: string) => {
    bookRef.current?.turnToPage(pageIndex);
    setHighlightedSlug(slug);
    setTimeout(() => {
      setHighlightedSlug((prev) => (prev === slug ? null : prev));
    }, 5200);
  };

  return (
    <div className="table-backdrop flex min-h-screen w-full flex-col overflow-x-hidden text-[#FAF7F0]">
      {/* Subtle Top Bar */}
      <header className="relative z-30 flex items-center justify-between px-3 py-2.5 sm:px-6 sm:py-3">
        <div className="flex min-w-0 items-center gap-2">
          <PavitramLogo size={34} color="#D4A857" accent="#F0D594" />
          <div className="min-w-0">
            <p className="truncate font-display text-[13px] font-semibold tracking-[0.06em] text-[#FAF6EE] sm:text-[15px]">
              {restaurantConfig.name}
            </p>
            <p className="font-body text-[8px] font-medium uppercase tracking-[0.22em] text-[#E8C67D]">
              {restaurantConfig.subLabel}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {favourites.length > 0 && (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#D4A857]/55 bg-[#D4A857]/15 px-2.5 py-1.5 font-body text-[10px] font-semibold text-[#FAF6EE]"
              title="Saved favourites"
            >
              <Heart className="h-3 w-3 fill-[#D4A857] text-[#D4A857]" />
              <span>{favourites.length}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D4A857]/50 bg-[#120F0C]/85 px-3 py-1.5 font-body text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E8C67D] transition-colors hover:bg-[#D4A857] hover:text-[#0E0B09]"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Search</span>
          </button>
        </div>
      </header>

      {/* Centered Book Stage */}
      <main className="relative z-20 flex flex-1 items-center justify-center overflow-hidden px-2 pb-16 pt-1 sm:px-4 sm:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex w-full items-center justify-center"
        >
          <MenuBook
            ref={bookRef}
            pages={pages}
            pageWidth={layout.pageWidth}
            pageHeight={layout.pageHeight}
            isPortrait={layout.isPortrait}
            startPage={currentPage}
            onPageChange={handlePageChange}
            soundEnabled={soundEnabled}
            zoom={zoom}
            highlightedSlug={highlightedSlug}
            favourites={favourites}
            onToggleFavourite={handleToggleFavourite}
            onViewPhoto={(item, categoryId) => setActivePhoto({ item, categoryId })}
          />
        </motion.div>
      </main>

      {/* Bottom Navigation Dock */}
      <PageNavigation
        pages={pages}
        currentPage={currentPage}
        onPrev={() => bookRef.current?.prevPage()}
        onNext={() => bookRef.current?.nextPage()}
        onJumpToPage={(idx) => bookRef.current?.turnToPage(idx)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenThumbnails={() => setThumbnailsOpen(true)}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        zoom={zoom}
        onZoomIn={() => setZoom((z) => Math.min(1.25, Number((z + 0.1).toFixed(2))))}
        onZoomOut={() => setZoom((z) => Math.max(0.85, Number((z - 0.1).toFixed(2))))}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
      />

      {/* Search & Favourites Modal */}
      <SearchMenu
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        entries={searchEntries}
        favourites={favourites}
        onToggleFavourite={handleToggleFavourite}
        onSelectDish={handleSelectDish}
      />

      {/* Thumbnails / Chapters Drawer */}
      <ThumbnailsDrawer
        isOpen={thumbnailsOpen}
        onClose={() => setThumbnailsOpen(false)}
        pages={pages}
        currentPage={currentPage}
        onSelectPage={(idx) => bookRef.current?.turnToPage(idx)}
      />

      {/* Tap-to-View Dish Photo Modal */}
      <DishPhotoModal
        dish={activePhoto?.item ?? null}
        categoryId={activePhoto?.categoryId}
        isFavourite={activePhoto ? favourites.includes(activePhoto.item.slug) : false}
        onToggleFavourite={handleToggleFavourite}
        onClose={() => setActivePhoto(null)}
      />
    </div>
  );
}
