import {
  CategoryId,
  MenuCategory,
  MenuItem,
  menuCategories,
} from '../config/menuData';

export interface BookPageDescriptor {
  id: string;
  type: 'cover' | 'welcome' | 'category' | 'chef' | 'back-cover';
  pageNumber: number;
  categoryId?: CategoryId;
  title: string;
  shortTitle: string;
  eyebrow?: string;
  subtitle?: string;
  isContinued?: boolean;
  items?: MenuItem[];
  featuredSlugs?: string[];
}

export interface PaginationMetrics {
  /** Number of dish rows allowed on a category page that displays 2-3 food photos. */
  firstPageCapacity: number;
  /** Number of dish rows allowed on continuation pages (no hero photo strip, extra breathing room). */
  continuationCapacity: number;
}

/**
 * Computes conservative item capacities based on actual page height so NO page
 * ever scrolls or clips content on either mobile (360px+) or desktop spreads.
 */
export function computePaginationMetrics(pageHeight: number, pageWidth: number): PaginationMetrics {
  // Overhead reserved for chrome (border, header, footer, category heading): ~128px
  // Photo strip height on first page of category: ~96px (when width >= 340) else ~80px
  // Each dish row height (name + description + subtle divider): ~44px (compact) to 46px
  const isCompact = pageWidth < 360 || pageHeight < 520;
  const chromeOverhead = isCompact ? 118 : 132;
  const photoStripHeight = isCompact ? 76 : 94;
  const rowHeight = isCompact ? 42 : 44;

  const usableFirst = Math.max(pageHeight - chromeOverhead - photoStripHeight - 16, 130);
  const usableCont = Math.max(pageHeight - chromeOverhead - 16, 200);

  const firstPageCapacity = Math.max(3, Math.floor(usableFirst / rowHeight));
  const continuationCapacity = Math.max(5, Math.floor(usableCont / rowHeight));

  return {
    firstPageCapacity,
    continuationCapacity,
  };
}

/**
 * Builds the complete ordered array of physical book pages, automatically
 * splitting long categories onto "(continued)" pages based on screen size.
 */
export function buildBookPages(metrics: PaginationMetrics): BookPageDescriptor[] {
  const pages: BookPageDescriptor[] = [];

  // 1. Cover
  pages.push({
    id: 'cover',
    type: 'cover',
    pageNumber: 1,
    title: 'Hotel Pavitram',
    shortTitle: 'Cover',
  });

  // 2. Welcome
  pages.push({
    id: 'welcome',
    type: 'welcome',
    pageNumber: 2,
    title: 'Welcome',
    shortTitle: 'Welcome',
  });

  // 3. Auto-paginated categories
  menuCategories.forEach((cat: MenuCategory) => {
    const items = cat.items;
    let cursor = 0;
    let chunkIndex = 0;

    while (cursor < items.length) {
      const isFirst = chunkIndex === 0;
      const cap = isFirst ? metrics.firstPageCapacity : metrics.continuationCapacity;
      const slice = items.slice(cursor, cursor + cap);

      pages.push({
        id: isFirst ? cat.id : `${cat.id}-p${chunkIndex + 1}`,
        type: 'category',
        pageNumber: pages.length + 1,
        categoryId: cat.id,
        title: isFirst ? cat.title : `${cat.title} (continued)`,
        shortTitle: isFirst ? cat.shortTitle : `${cat.shortTitle} (${chunkIndex + 1})`,
        eyebrow: cat.eyebrow,
        subtitle: isFirst ? cat.subtitle : 'Freshly prepared pure vegetarian selections.',
        isContinued: !isFirst,
        items: slice,
        featuredSlugs: isFirst ? cat.featuredSlugs : undefined,
      });

      cursor += cap;
      chunkIndex += 1;
    }
  });

  // 4. Chef's Recommendations
  pages.push({
    id: 'chefs-recommendations',
    type: 'chef',
    pageNumber: pages.length + 1,
    title: "Chef's Recommendations",
    shortTitle: "Chef's Picks",
    eyebrow: 'Signature Selections',
    subtitle: 'Four beloved house favourites crafted for memorable dining.',
  });

  // 5. Back Cover
  pages.push({
    id: 'back-cover',
    type: 'back-cover',
    pageNumber: pages.length + 1,
    title: 'Thank You',
    shortTitle: 'Contact',
  });

  return pages;
}

export interface SearchableEntry {
  slug: string;
  name: string;
  description: string;
  price?: number;
  halfFull?: MenuItem['halfFull'];
  categoryId: CategoryId;
  categoryTitle: string;
  pageIndex: number;
  pageNumber: number;
  image: string;
}

export function buildSearchIndex(pages: BookPageDescriptor[]): SearchableEntry[] {
  const entries: SearchableEntry[] = [];
  pages.forEach((page, pageIndex) => {
    if (page.type !== 'category' || !page.items || !page.categoryId) return;
    page.items.forEach((item) => {
      entries.push({
        slug: item.slug,
        name: item.name,
        description: item.description,
        price: item.price,
        halfFull: item.halfFull,
        categoryId: page.categoryId!,
        categoryTitle: page.title.replace(' (continued)', ''),
        pageIndex,
        pageNumber: page.pageNumber,
        image: item.image,
      });
    });
  });
  return entries;
}
