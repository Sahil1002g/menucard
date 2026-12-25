import React from 'react';
import { MapPin, Phone, Clock, QrCode } from 'lucide-react';
import { restaurantConfig } from '../config/restaurant';
import { PavitramLogo } from './PavitramLogo';

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'h-3.5 w-3.5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const BackCover = React.forwardRef<HTMLDivElement>((_, ref) => {
  return (
    <div
      ref={ref}
      data-density="hard"
      className="cover-surface relative h-full w-full overflow-hidden select-none text-[#FAF6EE]"
    >
      {/* Gold foil double border */}
      <div className="pointer-events-none absolute inset-[10px] rounded-[2px] border-[1.5px] border-[#D4A857]/80" />
      <div className="pointer-events-none absolute inset-[14px] rounded-[1px] border border-[#9E7630]/50" />

      {/* Right binding shadow */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-3 bg-gradient-to-l from-black/55 to-transparent" />

      <div className="relative z-10 flex h-full w-full flex-col items-center justify-between px-6 py-6 text-center sm:px-8 sm:py-7">
        {/* Top Crest & Thank You */}
        <div className="flex flex-col items-center">
          <PavitramLogo size={60} color="#D4A857" accent="#F0D594" />
          <h2 className="gold-foil-text mt-1 font-display text-[22px] font-semibold tracking-[0.06em] sm:text-[24px]">
            {restaurantConfig.name}
          </h2>
          <p className="gold-foil-text font-script text-[20px] leading-tight">
            {restaurantConfig.closingHeadline}
          </p>
          <p className="mt-0.5 font-body text-[9.5px] font-medium tracking-[0.08em] text-[#E8C67D]/90">
            {restaurantConfig.closingMessage}
          </p>
        </div>

        {/* Required Restaurant Notes */}
        <div className="w-full max-w-[300px] rounded-[6px] border border-[#D4A857]/35 bg-[#120F0C]/75 px-3.5 py-2.5 text-left backdrop-blur-[2px]">
          <h3 className="mb-1 text-center font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E8C67D]">
            Important Notes
          </h3>
          <ul className="space-y-1 font-body text-[8.5px] leading-[1.35] text-[#FAF6EE]/90 sm:text-[9px]">
            {restaurantConfig.notes.map((note, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="mt-[4px] h-[3.5px] w-[3.5px] shrink-0 rounded-full bg-[#D4A857]" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Details with clear [ADD ...] placeholders */}
        <div className="w-full max-w-[300px] space-y-1.5 text-left font-body text-[9px] text-[#E8C67D] sm:text-[9.5px]">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D4A857]" />
            <span className="truncate font-medium">{restaurantConfig.address}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 shrink-0 text-[#D4A857]" />
            <span className="truncate font-medium">{restaurantConfig.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <InstagramIcon className="h-3.5 w-3.5 shrink-0 text-[#D4A857]" />
            <span className="truncate font-medium">{restaurantConfig.instagram}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 shrink-0 text-[#D4A857]" />
            <span className="truncate font-medium">{restaurantConfig.hours}</span>
          </div>
        </div>

        {/* QR Code Placeholder */}
        <div className="flex flex-col items-center gap-1 rounded-[6px] border border-[#D4A857]/60 bg-[#FAF6EE] px-3 py-2 text-[#1E1A16] shadow">
          <QrCode className="h-10 w-10 text-[#1E1A16]" strokeWidth={1.4} />
          <span className="font-body text-[7.5px] font-semibold uppercase tracking-[0.14em] text-[#C05A2B]">
            {restaurantConfig.qrNote}
          </span>
        </div>
      </div>
    </div>
  );
});

BackCover.displayName = 'BackCover';
