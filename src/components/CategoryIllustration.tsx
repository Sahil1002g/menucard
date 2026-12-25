import React from 'react';
import { CategoryId } from '../config/menuData';

interface CategoryIllustrationProps {
  categoryId?: CategoryId | 'cover' | 'welcome' | 'chef';
  label?: string;
  compact?: boolean;
}

/**
 * Elegant minimal line-art culinary illustration shown cleanly whenever
 * a local /images/<slug>.webp photo is not yet added.
 */
export const CategoryIllustration: React.FC<CategoryIllustrationProps> = ({
  categoryId = 'indian-main-course',
  label,
  compact = false,
}) => {
  const renderIcon = () => {
    switch (categoryId) {
      case 'soups':
        return (
          <g stroke="#173D2B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M18 32h28c0 9-6 14-14 14s-14-5-14-14z" fill="#B8913A" fillOpacity="0.14" />
            <path d="M14 32h36" />
            <path d="M26 24c0-3 2-4 2-7" stroke="#B8913A" />
            <path d="M32 23c0-3 2-4 2-7" stroke="#B8913A" />
            <path d="M38 24c0-3 2-4 2-7" stroke="#B8913A" />
          </g>
        );
      case 'beverages':
        return (
          <g stroke="#173D2B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M22 20h20l-2 26H24L22 20z" fill="#B8913A" fillOpacity="0.14" />
            <path d="M35 20l4-9" stroke="#C2552D" />
            <path d="M23 30h18" stroke="#B8913A" strokeDasharray="2 2" />
            <circle cx="38" cy="20" r="3" fill="#C2552D" fillOpacity="0.25" stroke="#C2552D" />
          </g>
        );
      case 'indian-breads':
        return (
          <g stroke="#173D2B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <ellipse cx="32" cy="34" rx="18" ry="10" fill="#B8913A" fillOpacity="0.16" />
            <path d="M20 33c4-4 8-4 12 0s8 4 12 0" stroke="#B8913A" />
            <circle cx="28" cy="30" r="1.2" fill="#C2552D" />
            <circle cx="37" cy="36" r="1.2" fill="#C2552D" />
          </g>
        );
      case 'desserts':
        return (
          <g stroke="#173D2B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M20 42h24l-2-10H22l-2 10z" fill="#B8913A" fillOpacity="0.16" />
            <path d="M24 32a8 8 0 0 1 16 0" fill="#C2552D" fillOpacity="0.18" />
            <circle cx="32" cy="20" r="3" fill="#C2552D" stroke="#C2552D" />
            <path d="M16 42h32" />
          </g>
        );
      case 'chinese-starters':
      case 'chinese-main-course':
        return (
          <g stroke="#173D2B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M18 32h28c0 9-6 14-14 14s-14-5-14-14z" fill="#B8913A" fillOpacity="0.14" />
            <path d="M22 28l18-12" stroke="#C2552D" />
            <path d="M28 29l16-10" stroke="#B8913A" />
            <path d="M16 32h32" />
          </g>
        );
      case 'tandoori-starters':
      case 'sizzlers':
        return (
          <g stroke="#173D2B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M16 38l32-16" stroke="#B8913A" />
            <rect x="22" y="30" width="6" height="6" rx="1" transform="rotate(-26 25 33)" fill="#C2552D" fillOpacity="0.22" />
            <rect x="30" y="26" width="6" height="6" rx="1" transform="rotate(-26 33 29)" fill="#173D2B" fillOpacity="0.16" />
            <rect x="38" y="22" width="6" height="6" rx="1" transform="rotate(-26 41 25)" fill="#C2552D" fillOpacity="0.22" />
            <path d="M16 46h32" />
          </g>
        );
      case 'pasta-sandwiches':
        return (
          <g stroke="#173D2B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M16 36l16-14 16 14H16z" fill="#B8913A" fillOpacity="0.18" />
            <path d="M16 40h32" />
            <path d="M22 33h20" stroke="#C2552D" strokeDasharray="3 2" />
          </g>
        );
      case 'cover':
      case 'welcome':
        return (
          <g stroke="#D4B46A" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <circle cx="32" cy="32" r="18" strokeOpacity="0.6" />
            <path d="M32 18c-5 7-5 15 0 22 5-7 5-15 0-22z" fill="#D4B46A" fillOpacity="0.18" />
            <path d="M32 40c-8-3-12-9-12-15 5 1 9 6 12 15z" fill="#D4B46A" fillOpacity="0.12" />
            <path d="M32 40c8-3 12-9 12-15-5 1-9 6-12 15z" fill="#D4B46A" fillOpacity="0.12" />
          </g>
        );
      default:
        // Royal handi / cloche illustration for Indian, Maharashtrian, Paneer, Rice & Dal, Chef
        return (
          <g stroke="#173D2B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M16 36a16 14 0 0 1 32 0H16z" fill="#B8913A" fillOpacity="0.15" />
            <circle cx="32" cy="20" r="2.2" fill="#B8913A" stroke="#B8913A" />
            <path d="M12 39h40" />
            <path d="M24 30c2-3 5-5 8-5" stroke="#C2552D" strokeOpacity="0.7" />
          </g>
        );
    }
  };

  const isDarkBg = categoryId === 'cover';

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center p-2 text-center ${
        isDarkBg
          ? 'bg-gradient-to-br from-[#173D2B] via-[#133324] to-[#0D2319]'
          : 'bg-gradient-to-br from-[#F4EFE4] via-[#EDE5D5] to-[#E5DBC6]'
      }`}
    >
      <svg
        width={compact ? 36 : 52}
        height={compact ? 36 : 52}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
      >
        {renderIcon()}
      </svg>
      {label && !compact && (
        <span
          className={`mt-1 line-clamp-1 max-w-[92%] font-display text-[10px] italic tracking-wide ${
            isDarkBg ? 'text-[#D4B46A]/85' : 'text-[#173D2B]/75'
          }`}
        >
          {label}
        </span>
      )}
    </div>
  );
};
