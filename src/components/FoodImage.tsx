import React, { useState } from 'react';
import { CategoryId } from '../config/menuData';
import { CategoryIllustration } from './CategoryIllustration';

interface FoodImageProps {
  src: string;
  alt: string;
  categoryId?: CategoryId | 'cover' | 'welcome' | 'chef';
  aspectClass?: string;
  className?: string;
  compact?: boolean;
  showLabelOnFallback?: boolean;
  onClick?: () => void;
}

export const FoodImage: React.FC<FoodImageProps> = ({
  src,
  alt,
  categoryId = 'indian-main-course',
  aspectClass = 'aspect-[4/3]',
  className = '',
  compact = false,
  showLabelOnFallback = true,
  onClick,
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      onClick={onClick}
      className={`relative w-full overflow-hidden rounded-[5px] border border-[#B8913A]/30 bg-[#EFE8DA] ${aspectClass} ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
      ) : (
        <CategoryIllustration
          categoryId={categoryId}
          label={showLabelOnFallback ? alt : undefined}
          compact={compact}
        />
      )}
    </div>
  );
};
