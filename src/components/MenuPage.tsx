import React from 'react';
import { restaurantConfig } from '../config/restaurant';
import { PavitramLogo } from './PavitramLogo';

interface MenuPageProps {
  children: React.ReactNode;
  pageNumber: number;
  side?: 'left' | 'right';
  showChrome?: boolean;
  className?: string;
}

/**
 * Physical paper page wrapper.
 * Strictly overflow-hidden (never scrolls inside a page); pagination splits
 * items onto "(continued)" pages automatically based on viewport size.
 */
export const MenuPage = React.forwardRef<HTMLDivElement, MenuPageProps>(
  ({ children, pageNumber, side = 'right', showChrome = true, className = '' }, ref) => {
    const spineClass = side === 'left' ? 'page-spine-left' : 'page-spine-right';

    return (
      <div
        ref={ref}
        className={`relative h-full w-full overflow-hidden select-none paper-surface ${spineClass} ${className}`}
      >
        {showChrome && (
          <>
            {/* Thin gold double editorial border */}
            <div className="pointer-events-none absolute inset-[10px] rounded-[2px] border border-[#B8913A]/45" />
            <div className="pointer-events-none absolute inset-[13px] rounded-[1px] border border-[#B8913A]/18" />
            {/* Corner accents */}
            <span className="pointer-events-none absolute top-[8px] left-[8px] h-2 w-2 border-t border-l border-[#B8913A]" />
            <span className="pointer-events-none absolute top-[8px] right-[8px] h-2 w-2 border-t border-r border-[#B8913A]" />
            <span className="pointer-events-none absolute bottom-[8px] left-[8px] h-2 w-2 border-b border-l border-[#B8913A]" />
            <span className="pointer-events-none absolute bottom-[8px] right-[8px] h-2 w-2 border-b border-r border-[#B8913A]" />
          </>
        )}

        <div className="relative flex h-full w-full flex-col px-5 py-4 sm:px-6 sm:py-5">
          {/* Top brand header */}
          {showChrome && (
            <div className="mb-1.5 flex shrink-0 items-center justify-between border-b border-[#B8913A]/25 pb-1.5">
              <div className="flex items-center gap-1.5">
                <PavitramLogo size={20} color="#9E7630" accent="#D4A857" />
                <span className="font-display text-[9px] font-semibold uppercase tracking-[0.18em] text-[#1E1A16]">
                  {restaurantConfig.name}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 font-body text-[8px] font-semibold uppercase tracking-[0.18em] text-[#2E7D32]">
                <span className="inline-block h-[5px] w-[5px] rounded-full bg-[#2E7D32]" />
                {restaurantConfig.subLabel}
              </span>
            </div>
          )}

          {/* Content area — strictly no internal scrolling */}
          <div className="min-h-0 flex-1 overflow-hidden">
            {children}
          </div>

          {/* Footer */}
          {showChrome && (
            <div className="mt-1.5 flex shrink-0 items-center justify-between border-t border-[#B8913A]/25 pt-1.5">
              <span className="font-body text-[7.5px] uppercase tracking-[0.16em] text-[#525954]">
                Prices in INR ({restaurantConfig.currency}) · Pure Veg
              </span>
              <span className="font-display text-[11px] font-semibold tracking-[0.12em] text-[#173D2B] tabular-nums">
                {String(pageNumber).padStart(2, '0')}
              </span>
            </div>
          )}
        </div>
      </div>
    );
  }
);

MenuPage.displayName = 'MenuPage';
