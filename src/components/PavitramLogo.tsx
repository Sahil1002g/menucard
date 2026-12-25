import React from 'react';

interface PavitramLogoProps {
  size?: number;
  color?: string;
  accent?: string;
  className?: string;
}

/**
 * Ornate gold chef-hat, fork & spoon emblem flanked by botanical olive leaf sprigs.
 */
export const PavitramLogo: React.FC<PavitramLogoProps> = ({
  size = 56,
  color = '#D4A857',
  accent = '#F0D594',
  className = '',
}) => {
  return (
    <svg
      width={size}
      height={size * 0.72}
      viewBox="0 0 120 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Hotel Pavitram Crest"
    >
      {/* Chef Hat Outline */}
      <path
        d="M44 43C38 41 35 35 36 29C37 23 43 20 48 22C50 15 56 11 60 11C64 11 70 15 72 22C77 20 83 23 84 29C85 35 82 41 76 43"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M43 44C47 40 53 38 60 38C67 38 73 40 77 44"
        stroke={accent}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Lower circular cradle */}
      <path
        d="M42 46C39 58 46 72 60 73C74 72 81 58 78 46"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Fork (left inside) */}
      <path
        d="M52 45V53M55 45V53M58 45V53M52 53C52 56 58 56 58 53M55 56V70"
        stroke={accent}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Spoon (right inside) */}
      <ellipse
        cx="66.5"
        cy="51"
        rx="4"
        ry="6.5"
        fill={color}
        fillOpacity="0.9"
      />
      <path
        d="M66.5 57.5V70"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Left Olive Leaf Sprig */}
      <g stroke={color} strokeWidth="1.2" fill={color} fillOpacity="0.88">
        <path d="M36 69C29 63 24 55 21 44" fill="none" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M27 59C21 57 18 52 19 48C23 49 27 53 27 59Z" />
        <path d="M31 64C25 65 20 63 18 59C23 57 28 59 31 64Z" />
        <path d="M24 52C26 46 25 41 22 39C20 43 20 48 24 52Z" />
        <path d="M34 67C32 61 32 56 35 53C38 57 38 63 34 67Z" />
      </g>

      {/* Right Olive Leaf Sprig (mirrored) */}
      <g stroke={color} strokeWidth="1.2" fill={color} fillOpacity="0.88" transform="translate(120 0) scale(-1 1)">
        <path d="M36 69C29 63 24 55 21 44" fill="none" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M27 59C21 57 18 52 19 48C23 49 27 53 27 59Z" />
        <path d="M31 64C25 65 20 63 18 59C23 57 28 59 31 64Z" />
        <path d="M24 52C26 46 25 41 22 39C20 43 20 48 24 52Z" />
        <path d="M34 67C32 61 32 56 35 53C38 57 38 63 34 67Z" />
      </g>
    </svg>
  );
};
