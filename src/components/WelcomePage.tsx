import React from 'react';
import { restaurantConfig } from '../config/restaurant';
import { welcomeImagePath } from '../config/images';
import { MenuPage } from './MenuPage';
import { FoodImage } from './FoodImage';
import { PavitramLogo } from './PavitramLogo';

interface WelcomePageProps {
  pageNumber: number;
}

export const WelcomePage = React.forwardRef<HTMLDivElement, WelcomePageProps>(
  ({ pageNumber }, ref) => {
    return (
      <MenuPage ref={ref} pageNumber={pageNumber} side="left">
        <div className="flex h-full flex-col justify-between py-1">
          {/* Heading */}
          <div className="text-center">
            <span className="font-body text-[8px] font-semibold uppercase tracking-[0.3em] text-[#C2552D]">
              Pure Vegetarian Dining
            </span>
            <h2 className="mt-1 font-display text-[21px] font-semibold tracking-[0.02em] text-[#173D2B] sm:text-[24px]">
              {restaurantConfig.welcomeTitle}
            </h2>
            <div className="mx-auto mt-1.5 flex items-center justify-center gap-2">
              <span className="h-[1px] w-9 bg-[#B8913A]/55" />
              <PavitramLogo size={16} color="#173D2B" accent="#B8913A" />
              <span className="h-[1px] w-9 bg-[#B8913A]/55" />
            </div>
          </div>

          {/* Restaurant Photograph */}
          <div className="my-2">
            <FoodImage
              src={welcomeImagePath}
              alt="Hotel Pavitram Dining Room"
              categoryId="welcome"
              aspectClass="aspect-[16/9]"
            />
          </div>

          {/* Quote */}
          <blockquote className="border-y border-[#B8913A]/30 py-2 text-center font-display text-[12.5px] italic leading-snug text-[#173D2B] sm:text-[13.5px]">
            “{restaurantConfig.welcomeQuote}”
          </blockquote>

          {/* Story copy */}
          <div className="my-2 space-y-1.5 text-center">
            {restaurantConfig.welcomeMessage.map((para, i) => (
              <p
                key={i}
                className="font-body text-[10px] leading-[1.52] text-[#525954] sm:text-[10.5px]"
              >
                {para}
              </p>
            ))}
          </div>

          {/* 3-pillar highlights */}
          <div className="grid grid-cols-3 gap-2 border-t border-[#B8913A]/25 pt-2 text-center">
            {restaurantConfig.welcomeHighlights.map((item) => (
              <div key={item.title}>
                <h4 className="font-display text-[9.5px] font-semibold text-[#173D2B] sm:text-[10px]">
                  {item.title}
                </h4>
                <p className="mt-0.5 font-body text-[8px] leading-tight text-[#525954] sm:text-[8.5px]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </MenuPage>
    );
  }
);

WelcomePage.displayName = 'WelcomePage';
