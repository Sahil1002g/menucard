import React from 'react';
import { BookPageDescriptor } from '../utils/paginate';
import { MenuItem, menuCategories } from '../config/menuData';
import { MenuPage } from './MenuPage';
import { FoodItem } from './FoodItem';
import { FoodImage } from './FoodImage';

interface CategoryPageProps {
  page: BookPageDescriptor;
  side: 'left' | 'right';
  highlightedSlug: string | null;
  favourites: string[];
  onToggleFavourite: (slug: string) => void;
  onViewPhoto: (item: MenuItem, categoryId: NonNullable<BookPageDescriptor['categoryId']>) => void;
}

export const CategoryPage = React.forwardRef<HTMLDivElement, CategoryPageProps>(
  ({ page, side, highlightedSlug, favourites, onToggleFavourite, onViewPhoto }, ref) => {
    const categoryId = page.categoryId!;
    const items = page.items || [];
    const categoryObj = menuCategories.find((c) => c.id === categoryId);

    // Pick 2-3 large food photos on the first page of every category
    const featuredItems: MenuItem[] =
      !page.isContinued && page.featuredSlugs && categoryObj
        ? page.featuredSlugs
            .map((slug) => categoryObj.items.find((d) => d.slug === slug))
            .filter((d): d is MenuItem => Boolean(d))
            .slice(0, 3)
        : [];

    // Render subtle inline subgroup headers if items on this page change subgroup
    let lastSubgroup: string | undefined;

    return (
      <MenuPage ref={ref} pageNumber={page.pageNumber} side={side}>
        <div className="flex h-full flex-col overflow-hidden">
          {/* Category Heading */}
          <div className="mb-1.5 shrink-0 text-center">
            {page.eyebrow && (
              <span className="font-body text-[7.5px] font-semibold uppercase tracking-[0.26em] text-[#C2552D]">
                {page.eyebrow}
              </span>
            )}
            <h2 className="font-display text-[18px] font-semibold leading-tight text-[#173D2B] sm:text-[21px]">
              {page.title}
            </h2>
            <div className="mx-auto mt-1 flex items-center justify-center gap-2">
              <span className="h-[1px] w-8 bg-[#B8913A]/50" />
              <span className="h-1 w-1 rotate-45 bg-[#B8913A]" />
              <span className="h-[1px] w-8 bg-[#B8913A]/50" />
            </div>
          </div>

          {/* 2–3 Large Food Photos Strip (on first page of category) */}
          {featuredItems.length > 0 && (
            <div
              className={`mb-2 grid shrink-0 gap-1.5 ${
                featuredItems.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
              }`}
            >
              {featuredItems.map((feat) => (
                <div
                  key={feat.slug}
                  className="group flex flex-col"
                >
                  <FoodImage
                    src={feat.image}
                    alt={feat.name}
                    categoryId={categoryId}
                    aspectClass="aspect-[4/3]"
                    compact
                    showLabelOnFallback={false}
                    onClick={() => onViewPhoto(feat, categoryId)}
                  />
                  <span className="mt-0.5 truncate text-center font-body text-[8px] font-medium text-[#525954]">
                    {feat.name}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Dish List — cleanly divided, never scrolls */}
          <div className="min-h-0 flex-1 divide-y divide-[#B8913A]/15 overflow-hidden">
            {items.map((item) => {
              const showSub = item.subgroup && item.subgroup !== lastSubgroup;
              lastSubgroup = item.subgroup;

              return (
                <React.Fragment key={item.slug}>
                  {showSub && (
                    <div className="bg-[#173D2B]/[0.04] px-1.5 py-[2px] font-display text-[9px] font-semibold uppercase tracking-[0.14em] text-[#173D2B]">
                      {item.subgroup}
                    </div>
                  )}
                  <FoodItem
                    item={item}
                    isHighlighted={highlightedSlug === item.slug}
                    isFavourite={favourites.includes(item.slug)}
                    onToggleFavourite={onToggleFavourite}
                    onViewPhoto={(clicked) => onViewPhoto(clicked, categoryId)}
                  />
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </MenuPage>
    );
  }
);

CategoryPage.displayName = 'CategoryPage';
