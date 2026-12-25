import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Search,
  LayoutGrid,
  Volume2,
  VolumeX,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { BookPageDescriptor } from '../utils/paginate';

interface PageNavigationProps {
  pages: BookPageDescriptor[];
  currentPage: number;
  onPrev: () => void;
  onNext: () => void;
  onJumpToPage: (index: number) => void;
  onOpenSearch: () => void;
  onOpenThumbnails: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export const PageNavigation: React.FC<PageNavigationProps> = ({
  pages,
  currentPage,
  onPrev,
  onNext,
  onJumpToPage,
  onOpenSearch,
  onOpenThumbnails,
  soundEnabled,
  onToggleSound,
  zoom,
  onZoomIn,
  onZoomOut,
  isFullscreen,
  onToggleFullscreen,
}) => {
  const totalPages = pages.length;
  const activePage = pages[currentPage] || pages[0];
  const progress = totalPages > 0 ? ((currentPage + 1) / totalPages) * 100 : 0;

  // Quick category tab targets (first page of key categories)
  const quickTabs = [
    { label: 'Soups', id: 'soups' },
    { label: 'Starters', id: 'chinese-starters' },
    { label: 'Paneer', id: 'paneer-dishes' },
    { label: 'Rice & Dal', id: 'indian-rice-dal' },
    { label: 'Desserts', id: 'desserts' },
  ]
    .map((tab) => ({
      ...tab,
      idx: pages.findIndex((p) => p.categoryId === tab.id && !p.isContinued),
    }))
    .filter((tab) => tab.idx >= 0);

  // Stop events from ever bubbling to StPageFlip
  const stop = (e: React.SyntheticEvent) => e.stopPropagation();

  return (
    <div
      className="fixed inset-x-0 bottom-2.5 z-40 flex flex-col items-center px-2.5 sm:bottom-4 sm:px-4"
      onPointerDown={stop}
      onClick={stop}
    >
      {/* Subtle progress line */}
      <div className="mb-1.5 h-[2px] w-full max-w-[740px] overflow-hidden rounded-full bg-[#FAF7F0]/15">
        <div
          className="h-full rounded-full bg-[#B8913A] transition-all duration-400"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Main Dock — compact enough for 360px mobile with zero horizontal overflow */}
      <div className="flex w-full max-w-[820px] items-center justify-between gap-1 rounded-full border border-[#D4A857]/45 bg-[#110E0B]/92 px-2 py-1.5 text-[#FAF6EE] shadow-[0_12px_32px_rgba(0,0,0,0.65)] backdrop-blur-md sm:gap-2 sm:px-4">
        {/* Prev / Page Number / Next */}
        <div className="flex items-center gap-0.5 sm:gap-1.5">
          <button
            type="button"
            onClick={onPrev}
            disabled={currentPage <= 0}
            aria-label="Previous page"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#D4A857]/35 text-[#E8C67D] transition-colors hover:bg-[#D4A857]/20 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onOpenThumbnails}
            className="flex cursor-pointer flex-col items-center rounded-full px-1.5 py-0.5 text-center transition-colors hover:bg-[#D4A857]/15 sm:px-2.5"
            title="View all pages"
          >
            <span className="font-display text-[11px] font-semibold tracking-[0.12em] text-[#FAF6EE] tabular-nums sm:text-[12px]">
              {String(currentPage + 1).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}
            </span>
            <span className="hidden max-w-[96px] truncate font-body text-[7.5px] uppercase tracking-[0.16em] text-[#E8C67D] sm:block">
              {activePage?.shortTitle}
            </span>
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={currentPage >= totalPages - 1}
            aria-label="Next page"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#D4A857]/35 text-[#E8C67D] transition-colors hover:bg-[#D4A857]/20 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Category Tabs (desktop) */}
        <div className="hidden items-center gap-1 lg:flex">
          {quickTabs.map((tab) => {
            const isActive = activePage?.categoryId === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onJumpToPage(tab.idx)}
                className={`cursor-pointer rounded-full px-2.5 py-1 font-body text-[9.5px] font-medium uppercase tracking-[0.12em] transition-colors ${
                  isActive
                    ? 'bg-[#D4A857] font-semibold text-[#0E0B09]'
                    : 'text-[#FAF6EE]/78 hover:bg-[#D4A857]/20 hover:text-[#FAF6EE]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tools */}
        <div className="flex items-center gap-0.5 sm:gap-1">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search menu"
            title="Search menu"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#E8C67D] transition-colors hover:bg-[#D4A857]/20"
          >
            <Search className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onOpenThumbnails}
            aria-label="Page thumbnails"
            title="Page thumbnails"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#E8C67D] transition-colors hover:bg-[#D4A857]/20"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onZoomOut}
            disabled={zoom <= 0.85}
            aria-label="Zoom out"
            title="Zoom out"
            className="hidden h-8 w-7 cursor-pointer items-center justify-center rounded-full text-[#FAF6EE]/80 transition-colors hover:bg-[#D4A857]/20 disabled:opacity-30 sm:flex"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onZoomIn}
            disabled={zoom >= 1.25}
            aria-label="Zoom in"
            title="Zoom in"
            className="hidden h-8 w-7 cursor-pointer items-center justify-center rounded-full text-[#FAF6EE]/80 transition-colors hover:bg-[#D4A857]/20 disabled:opacity-30 sm:flex"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute page sound' : 'Enable page sound'}
            title={soundEnabled ? 'Page sound: On' : 'Page sound: Off (tap to enable)'}
            className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-[#D4A857]/20 ${
              soundEnabled ? 'bg-[#D4A857] text-[#0E0B09]' : 'text-[#FAF6EE]/60'
            }`}
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            className="hidden h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#FAF6EE]/80 transition-colors hover:bg-[#D4A857]/20 sm:flex"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
