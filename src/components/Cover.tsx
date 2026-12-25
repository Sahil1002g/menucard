import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { restaurantConfig } from '../config/restaurant';
import { coverImagePath } from '../config/images';
import { PavitramLogo } from './PavitramLogo';

interface CoverProps {
  onOpenMenu: () => void;
}

/** Ornate botanical olive corner flourish matching the luxury cover frame */
const CornerFlourish: React.FC<{ className?: string; flipX?: boolean; flipY?: boolean }> = ({
  className = '',
  flipX = false,
  flipY = false,
}) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    className={`pointer-events-none h-14 w-14 sm:h-16 sm:w-16 ${className}`}
    style={{
      transform: `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`,
    }}
    aria-hidden="true"
  >
    <path
      d="M8 72C12 46 26 24 58 10"
      stroke="#D4A857"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <path d="M12 52C20 48 26 42 27 34C20 35 14 42 12 52Z" fill="#D4A857" fillOpacity="0.9" />
    <path d="M18 36C27 34 34 29 36 21C29 22 21 28 18 36Z" fill="#E8C67D" fillOpacity="0.9" />
    <path d="M32 22C41 21 48 18 52 12C44 12 36 16 32 22Z" fill="#D4A857" fillOpacity="0.9" />
    <path d="M22 46C30 46 37 42 40 36C32 35 25 39 22 46Z" fill="#B8863B" fillOpacity="0.85" />
    <path d="M10 64C18 62 24 58 26 52C18 52 12 57 10 64Z" fill="#E8C67D" fillOpacity="0.85" />
    <circle cx="15" cy="18" r="2.2" fill="#D4A857" />
    <circle cx="22" cy="13" r="1.6" fill="#E8C67D" />
  </svg>
);

const MiniLeafSprig: React.FC = () => (
  <svg viewBox="0 0 34 18" fill="none" className="h-3.5 w-7" aria-hidden="true">
    <path d="M3 15C11 12 20 8 31 3" stroke="#D4A857" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M11 12C9 7 12 3 16 4C16 8 14 11 11 12Z" fill="#D4A857" />
    <path d="M19 9C18 4 21 1 25 2C24 6 22 8 19 9Z" fill="#E8C67D" />
    <path d="M15 11C19 13 24 12 26 9C22 8 18 9 15 11Z" fill="#B8863B" />
  </svg>
);

export const Cover = React.forwardRef<HTMLDivElement, CoverProps>(({ onOpenMenu }, ref) => {
  const [heroError, setHeroError] = useState(false);

  return (
    <div
      ref={ref}
      data-density="hard"
      className="cover-surface relative h-full w-full overflow-hidden select-none text-[#FAF6EE]"
    >
      {/* Full-bleed dark-moody hero photograph blended seamlessly into leather top */}
      {!heroError && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] overflow-hidden">
          <img
            src={coverImagePath}
            alt="Hotel Pavitram Signature Dish"
            onError={() => setHeroError(true)}
            className="h-full w-full object-cover object-center opacity-95"
          />
          {/* Smooth vignette fade upward into obsidian leather */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0E0B09] via-[#0E0B09]/30 to-[#090706]/85" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090706]/95 via-transparent to-transparent" />
        </div>
      )}

      {/* Gold double border frame */}
      <div className="pointer-events-none absolute inset-[10px] rounded-[2px] border-[1.5px] border-[#D4A857]/85" />
      <div className="pointer-events-none absolute inset-[13px] rounded-[1px] border border-[#9E7630]/55" />

      {/* Ornate botanical corners */}
      <CornerFlourish className="absolute top-[11px] left-[11px]" />
      <CornerFlourish className="absolute top-[11px] right-[11px]" flipX />
      <CornerFlourish className="absolute bottom-[11px] left-[11px]" flipY />
      <CornerFlourish className="absolute bottom-[11px] right-[11px]" flipX flipY />

      {/* Spine shadow along left edge */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/55 to-transparent" />

      {/* Content overlay */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-between px-6 py-7 text-center sm:px-8 sm:py-8">
        {/* Top Brand Block */}
        <div className="flex w-full flex-col items-center pt-1">
          <PavitramLogo size={78} color="#D4A857" accent="#F0D594" />

          {/* — HOTEL — */}
          <div className="mt-1 flex w-full max-w-[260px] items-center justify-center gap-3">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#D4A857]" />
            <span className="font-display text-[13px] font-medium tracking-[0.28em] text-[#E8C67D] sm:text-[14px]">
              {restaurantConfig.prefix}
            </span>
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#D4A857]" />
          </div>

          {/* Main Gold Foil Restaurant Name */}
          <h1 className="gold-foil-text mt-0.5 font-display text-[36px] font-semibold leading-[1.06] tracking-[0.06em] sm:text-[42px]">
            {restaurantConfig.mainTitle}
          </h1>

          {/* PURE VEG RESTAURANT */}
          <p className="mt-1 font-display text-[10px] font-medium tracking-[0.34em] text-[#E8C67D]/95 sm:text-[11px]">
            {restaurantConfig.subLabel}
          </p>

          {/* Divider with mini leaf sprig */}
          <div className="mt-2.5 flex w-full max-w-[250px] items-center justify-center gap-2.5">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#D4A857]/80" />
            <MiniLeafSprig />
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#D4A857]/80" />
          </div>

          {/* Calligraphic Gold Tagline */}
          <div className="mt-2 leading-[1.1]">
            <p className="gold-foil-text font-script text-[24px] sm:text-[27px]">
              {restaurantConfig.taglineLine1}
            </p>
            <p className="gold-foil-text -mt-1 font-script text-[24px] sm:text-[27px]">
              {restaurantConfig.taglineLine2}
            </p>
          </div>
          <div className="mt-1 h-[1.5px] w-24 rounded-full bg-gradient-to-r from-transparent via-[#D4A857]/80 to-transparent" />
        </div>

        {/* Bottom MENU Pill + Turn the Page Indicator */}
        <div className="flex w-full flex-col items-center gap-1.5 pb-0.5">
          {/* Ornate bracketed MENU pill with extending gold lines */}
          <div className="flex w-full max-w-[290px] items-center justify-center">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#D4A857]" />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenMenu();
              }}
              className="mx-1 cursor-pointer rounded-full border-[1.2px] border-[#D4A857] bg-[#0D0A08]/80 px-7 py-1.5 font-display text-[14px] font-medium tracking-[0.42em] text-[#F0D594] shadow-[0_6px_20px_rgba(0,0,0,0.65)] backdrop-blur-[2px] transition-all duration-200 hover:bg-[#D4A857] hover:text-[#0E0B09]"
            >
              MENU
            </button>
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#D4A857]" />
          </div>

          <MiniLeafSprig />

          {/* Minimal Mouse / Scroll & Turn the Page cue */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenMenu();
            }}
            className="mt-0.5 flex cursor-pointer flex-col items-center gap-0.5 text-[#E8C67D]/90 transition-opacity hover:opacity-100"
          >
            <span className="flex h-6 w-4 items-start justify-center rounded-full border border-[#D4A857]/85 p-1">
              <span className="h-1.5 w-[2px] rounded-full bg-[#E8C67D]" />
            </span>
            <span className="font-body text-[9.5px] font-medium tracking-[0.08em] text-[#E8C67D]">
              Turn the Page
            </span>
            <ChevronDown className="h-3 w-3 text-[#D4A857]" />
          </button>
        </div>
      </div>
    </div>
  );
});

Cover.displayName = 'Cover';
