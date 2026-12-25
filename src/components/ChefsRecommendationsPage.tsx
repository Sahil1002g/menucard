import React from 'react';
import { chefsRecommendations } from '../config/menuData';
import { dishBadges } from '../config/badges';
import { restaurantConfig } from '../config/restaurant';
import { MenuPage } from './MenuPage';
import { FoodImage } from './FoodImage';

interface ChefsRecommendationsPageProps {
  pageNumber: number;
  side: 'left' | 'right';
}

export const ChefsRecommendationsPage = React.forwardRef<
  HTMLDivElement,
  ChefsRecommendationsPageProps
>(({ pageNumber, side }, ref) => {
  return (
    <MenuPage ref={ref} pageNumber={pageNumber} side={side}>
      <div className="flex h-full flex-col overflow-hidden">
        {/* Heading */}
        <div className="mb-2 shrink-0 text-center">
          <span className="font-body text-[7.5px] font-semibold uppercase tracking-[0.26em] text-[#C2552D]">
            Signature Selections
          </span>
          <h2 className="font-display text-[19px] font-semibold leading-tight text-[#173D2B] sm:text-[21px]">
            Chef&apos;s Recommendations
          </h2>
          <p className="mt-0.5 font-body text-[9px] text-[#525954]">
            Four celebrated favourites crafted for an unforgettable meal.
          </p>
          <div className="mx-auto mt-1 flex items-center justify-center gap-2">
            <span className="h-[1px] w-8 bg-[#B8913A]/50" />
            <span className="h-1 w-1 rotate-45 bg-[#B8913A]" />
            <span className="h-[1px] w-8 bg-[#B8913A]/50" />
          </div>
        </div>

        {/* 2×2 Grid of 4 Large Photos */}
        <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-2.5 overflow-hidden">
          {chefsRecommendations.map((rec) => {
            const badge = dishBadges[rec.slug];
            return (
              <article
                key={rec.slug}
                className="flex min-h-0 flex-col overflow-hidden rounded-[6px] border border-[#B8913A]/35 bg-[#F4EFE4]/75 p-1.5"
              >
                <div className="relative min-h-0 flex-1">
                  <FoodImage
                    src={rec.image}
                    alt={rec.name}
                    categoryId="chef"
                    aspectClass="h-full w-full"
                    compact
                  />
                  {badge && (
                    <span className="absolute top-1.5 left-1.5 rounded-full bg-[#C2552D] px-1.5 py-[1px] font-body text-[7px] font-semibold uppercase tracking-[0.1em] text-[#FAF7F0] shadow">
                      {badge}
                    </span>
                  )}
                </div>

                <div className="mt-1.5 shrink-0">
                  <div className="flex items-start justify-between gap-1">
                    <h3 className="line-clamp-1 font-display text-[11px] font-semibold text-[#173D2B] sm:text-[11.5px]">
                      {rec.name}
                    </h3>
                    <span className="shrink-0 font-body text-[11px] font-bold tabular-nums text-[#173D2B]">
                      {restaurantConfig.currency}
                      {rec.price}
                    </span>
                  </div>
                  <p className="mt-0.5 line-clamp-2 font-body text-[8.5px] leading-[1.3] text-[#525954]">
                    {rec.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </MenuPage>
  );
});

ChefsRecommendationsPage.displayName = 'ChefsRecommendationsPage';
