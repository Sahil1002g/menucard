import React from 'react';
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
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

/** Real scannable QR code encoding https://g.page/r/CS9CeZcpL_ArEBM/review */
const GoogleReviewQR: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 31 31"
    shapeRendering="crispEdges"
    className="h-16 w-16 sm:h-[72px] sm:w-[72px]"
    aria-label="Google Review QR Code for Hotel Pavitram"
  >
    <path fill="#FAF6EE" d="M0 0h31v31H0z" />
    <path
      stroke="#1E1A16"
      d="M1 1.5h7m1 0h2m2 0h1m1 0h4m1 0h1m2 0h7M1 2.5h1m5 0h1m2 0h2m2 0h2m2 0h3m2 0h1m5 0h1M1 3.5h1m1 0h3m1 0h1m3 0h2m2 0h1m2 0h1m2 0h1m1 0h1m1 0h3m1 0h1M1 4.5h1m1 0h3m1 0h1m1 0h1m3 0h4m2 0h1m3 0h1m1 0h3m1 0h1M1 5.5h1m1 0h3m1 0h1m1 0h2m1 0h1m1 0h4m1 0h1m3 0h1m1 0h3m1 0h1M1 6.5h1m5 0h1m1 0h2m1 0h1m1 0h1m2 0h4m2 0h1m5 0h1M1 7.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7M9 8.5h3m1 0h1m1 0h2m1 0h3M1 9.5h1m3 0h1m1 0h6m5 0h1m1 0h7m2 0h1M2 10.5h5m2 0h2m1 0h3m1 0h2m2 0h1m2 0h7M1 11.5h1m2 0h2m1 0h2m1 0h2m1 0h6m2 0h1m1 0h1m5 0h1M2 12.5h1m1 0h1m4 0h1m2 0h1m2 0h1m1 0h2m5 0h1m1 0h1m1 0h2M3 13.5h2m1 0h2m1 0h2m1 0h4m1 0h1m4 0h1m5 0h1M5 14.5h1m4 0h1m1 0h2m1 0h5m1 0h1m1 0h7M2 15.5h3m1 0h2m2 0h1m1 0h1m1 0h3m1 0h2m1 0h1m1 0h2m1 0h2m1 0h1M1 16.5h3m1 0h1m2 0h4m1 0h2m3 0h1m1 0h1m2 0h2m3 0h2M1 17.5h1m2 0h1m1 0h4m1 0h1m2 0h1m1 0h1m3 0h1m3 0h1m3 0h1M1 18.5h1m2 0h1m1 0h1m1 0h3m3 0h3m1 0h1m1 0h1m2 0h4m1 0h2M3 19.5h1m3 0h2m2 0h1m4 0h1m2 0h1m1 0h1m2 0h2m1 0h1m1 0h1M3 20.5h2m3 0h1m2 0h3m1 0h2m1 0h3m4 0h1m2 0h2M1 21.5h7m1 0h1m1 0h1m2 0h3m3 0h7m2 0h1M9 22.5h1m1 0h3m3 0h1m1 0h3m3 0h1m3 0h1M1 23.5h7m1 0h2m1 0h1m1 0h5m2 0h1m1 0h1m1 0h3m1 0h1M1 24.5h1m5 0h1m5 0h2m2 0h5m3 0h1M1 25.5h1m1 0h3m1 0h1m1 0h1m4 0h1m3 0h1m1 0h7m1 0h1M1 26.5h1m1 0h3m1 0h1m3 0h1m1 0h3m1 0h1m4 0h1m6 0h1M1 27.5h1m1 0h3m1 0h1m2 0h2m1 0h1m1 0h2m3 0h2m2 0h1m1 0h4M1 28.5h1m5 0h1m4 0h1m2 0h2m1 0h1m2 0h3m1 0h2m1 0h2M1 29.5h7m1 0h4m1 0h2m4 0h2m1 0h4m1 0h1"
    />
  </svg>
);

export const BackCover = React.forwardRef<HTMLDivElement>((_, ref) => {
  const stop = (e: React.SyntheticEvent) => e.stopPropagation();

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

      <div className="relative z-10 flex h-full w-full flex-col items-center justify-between px-5 py-5 text-center sm:px-7 sm:py-6">
        {/* Top Crest & Thank You */}
        <div className="flex flex-col items-center">
          <PavitramLogo size={54} color="#D4A857" accent="#F0D594" />
          <h2 className="gold-foil-text mt-1 font-display text-[21px] font-semibold tracking-[0.06em] sm:text-[23px]">
            {restaurantConfig.name}
          </h2>
          <p className="gold-foil-text font-script text-[19px] leading-tight">
            {restaurantConfig.closingHeadline}
          </p>
          <p className="mt-0.5 font-body text-[9px] font-medium tracking-[0.08em] text-[#E8C67D]/90">
            {restaurantConfig.closingMessage}
          </p>
        </div>

        {/* Required Restaurant Notes */}
        <div className="w-full max-w-[310px] rounded-[6px] border border-[#D4A857]/35 bg-[#120F0C]/75 px-3 py-2 text-left backdrop-blur-[2px]">
          <h3 className="mb-1 text-center font-display text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#E8C67D]">
            Important Notes
          </h3>
          <ul className="space-y-0.5 font-body text-[8px] leading-[1.35] text-[#FAF6EE]/90 sm:text-[8.5px]">
            {restaurantConfig.notes.map((note, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="mt-[4px] h-[3.5px] w-[3.5px] shrink-0 rounded-full bg-[#D4A857]" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Details */}
        <div
          className="w-full max-w-[310px] space-y-1.5 text-left font-body text-[8.5px] text-[#FAF6EE]/92 sm:text-[9px]"
          onPointerDown={stop}
          onClick={stop}
        >
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4A857]" />
            <span className="leading-[1.35] text-[#FAF6EE]/92">
              {restaurantConfig.address}
            </span>
          </div>

          <a
            href={`tel:${restaurantConfig.phone}`}
            className="flex items-center gap-2 text-[#E8C67D] transition-colors hover:text-[#F0D594]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-[#D4A857]" />
            <span className="font-medium tabular-nums">{restaurantConfig.phone}</span>
          </a>

          <a
            href={restaurantConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#E8C67D] transition-colors hover:text-[#F0D594]"
          >
            <InstagramIcon className="h-3.5 w-3.5 shrink-0 text-[#D4A857]" />
            <span className="font-medium">{restaurantConfig.instagram}</span>
            <ExternalLink className="h-2.5 w-2.5 opacity-70" />
          </a>

          <div className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 shrink-0 text-[#D4A857]" />
            <span className="font-medium text-[#FAF6EE]/90">{restaurantConfig.hours}</span>
          </div>
        </div>

        {/* Scannable & Clickable Google Review QR Code */}
        <a
          href={restaurantConfig.reviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          onPointerDown={stop}
          onClick={stop}
          className="group flex flex-col items-center gap-1 rounded-[6px] border border-[#D4A857]/70 bg-[#FAF6EE] px-2.5 py-2 text-[#1E1A16] shadow-md transition-transform duration-200 hover:scale-[1.03]"
          title="Leave a Google Review for Hotel Pavitram"
        >
          <GoogleReviewQR />
          <span className="inline-flex items-center gap-1 font-body text-[7.5px] font-semibold uppercase tracking-[0.12em] text-[#C05A2B]">
            <span>{restaurantConfig.qrNote}</span>
            <ExternalLink className="h-2.5 w-2.5" />
          </span>
        </a>
      </div>
    </div>
  );
});

BackCover.displayName = 'BackCover';
