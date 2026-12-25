import React, { useEffect, useImperativeHandle, useRef } from 'react';
import { PageFlip } from 'page-flip';
import { BookPageDescriptor } from '../utils/paginate';
import { CategoryId, MenuItem } from '../config/menuData';
import { Cover } from './Cover';
import { WelcomePage } from './WelcomePage';
import { CategoryPage } from './CategoryPage';
import { ChefsRecommendationsPage } from './ChefsRecommendationsPage';
import { BackCover } from './BackCover';
import { playPageFlipSound } from '../utils/sound';

export interface MenuBookHandle {
  turnToPage: (pageIndex: number) => void;
  nextPage: () => void;
  prevPage: () => void;
}

interface MenuBookProps {
  pages: BookPageDescriptor[];
  pageWidth: number;
  pageHeight: number;
  isPortrait: boolean;
  startPage: number;
  onPageChange: (pageIndex: number) => void;
  soundEnabled: boolean;
  zoom: number;
  highlightedSlug: string | null;
  favourites: string[];
  onToggleFavourite: (slug: string) => void;
  onViewPhoto: (item: MenuItem, categoryId: CategoryId) => void;
}

export const MenuBook = React.forwardRef<MenuBookHandle, MenuBookProps>(
  (
    {
      pages,
      pageWidth,
      pageHeight,
      isPortrait,
      startPage,
      onPageChange,
      soundEnabled,
      zoom,
      highlightedSlug,
      favourites,
      onToggleFavourite,
      onViewPhoto,
    },
    ref
  ) => {
    const hostRef = useRef<HTMLDivElement | null>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);
    const pageFlipRef = useRef<PageFlip | null>(null);
    const soundEnabledRef = useRef(soundEnabled);

    useEffect(() => {
      soundEnabledRef.current = soundEnabled;
    }, [soundEnabled]);

    // Initialize StPageFlip whenever book dimensions or pagination changes.
    // StPageFlip's destroy() removes both the wrapper and the block element from the DOM,
    // which would leave the book blank under React 19 StrictMode or on resize.
    // We preserve and reattach the React-owned page nodes on cleanup.
    useEffect(() => {
      const host = hostRef.current;
      const container = containerRef.current;
      if (!host || !container) return;

      // Ensure container is attached to host if a prior cleanup ran
      if (!host.contains(container)) {
        host.appendChild(container);
      }

      const elements = Array.from(
        container.querySelectorAll<HTMLElement>('.pavitram-page')
      );
      if (elements.length === 0) return;

      // Reset any inline positioning left over from a previous PageFlip instance
      elements.forEach((el) => {
        el.removeAttribute('style');
        el.classList.remove('stf__item', '--soft', '--hard', '--left', '--right', '--simple');
      });

      const safeStart = Math.max(0, Math.min(pages.length - 1, startPage));

      const flip = new PageFlip(container, {
        width: pageWidth,
        height: pageHeight,
        size: 'fixed',
        minWidth: 280,
        maxWidth: 540,
        minHeight: 420,
        maxHeight: 760,
        showCover: true,
        usePortrait: isPortrait,
        startPage: safeStart,
        maxShadowOpacity: 0.42,
        drawShadow: true,
        flippingTime: 760,
        mobileScrollSupport: false,
        clickEventForward: true,
        useMouseEvents: true,
        swipeDistance: 24,
        showPageCorners: true,
        autoSize: true,
      });

      flip.loadFromHTML(elements);

      flip.on('flip', (e) => {
        const idx = typeof e.data === 'number' ? e.data : 0;
        onPageChange(idx);
        if (soundEnabledRef.current) {
          playPageFlipSound();
        }
      });

      pageFlipRef.current = flip;

      return () => {
        try {
          // Rescue React-owned page nodes before PageFlip.destroy() deletes them
          elements.forEach((el) => {
            el.removeAttribute('style');
            el.classList.remove('stf__item', '--soft', '--hard', '--left', '--right', '--simple');
            container.appendChild(el);
          });
          flip.destroy();
          // Re-attach container back to host after flip.destroy() calls block.remove()
          if (host && !host.contains(container)) {
            host.appendChild(container);
          }
          // Reset container classes left by PageFlip
          container.className = 'relative';
          container.removeAttribute('style');
        } catch {
          // ignore cleanup errors on rapid resize
        }
        pageFlipRef.current = null;
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pages.length, pageWidth, pageHeight, isPortrait]);

    useImperativeHandle(ref, () => ({
      turnToPage: (pageIndex: number) => {
        const flip = pageFlipRef.current;
        if (!flip) return;
        const clamped = Math.max(0, Math.min(pages.length - 1, pageIndex));
        flip.turnToPage(clamped);
      },
      nextPage: () => {
        pageFlipRef.current?.flipNext();
      },
      prevPage: () => {
        pageFlipRef.current?.flipPrev();
      },
    }));

    // Keyboard arrow navigation
    useEffect(() => {
      const onKeyDown = (e: KeyboardEvent) => {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          pageFlipRef.current?.flipNext();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          pageFlipRef.current?.flipPrev();
        }
      };
      window.addEventListener('keydown', onKeyDown);
      return () => window.removeEventListener('keydown', onKeyDown);
    }, []);

    // When zoomed in, allow panning/scrolling without triggering page flips on accidental drag
    const handlePointerDownCapture = (e: React.PointerEvent) => {
      if (zoom > 1.01) {
        // Keep clicks on buttons working, block StPageFlip drag start while zoomed
        const target = e.target as HTMLElement;
        if (!target.closest('button')) {
          e.stopPropagation();
        }
      }
    };

    return (
      <div
        className="flex max-w-full items-center justify-center overflow-visible"
        onPointerDownCapture={handlePointerDownCapture}
      >
        <div
          ref={hostRef}
          className="transition-transform duration-300 ease-out"
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'center center',
          }}
        >
          <div
            ref={containerRef}
            key={`${isPortrait ? 'p' : 'l'}-${pageWidth}x${pageHeight}-${pages.length}`}
            className="relative"
          >
            {pages.map((page, index) => {
              const side: 'left' | 'right' = index % 2 === 1 ? 'left' : 'right';

              if (page.type === 'cover') {
                return (
                  <div key={page.id} className="pavitram-page" data-density="hard">
                    <Cover onOpenMenu={() => pageFlipRef.current?.flipNext()} />
                  </div>
                );
              }

              if (page.type === 'welcome') {
                return (
                  <div key={page.id} className="pavitram-page">
                    <WelcomePage pageNumber={page.pageNumber} />
                  </div>
                );
              }

              if (page.type === 'chef') {
                return (
                  <div key={page.id} className="pavitram-page">
                    <ChefsRecommendationsPage pageNumber={page.pageNumber} side={side} />
                  </div>
                );
              }

              if (page.type === 'back-cover') {
                return (
                  <div key={page.id} className="pavitram-page" data-density="hard">
                    <BackCover />
                  </div>
                );
              }

              return (
                <div key={page.id} className="pavitram-page">
                  <CategoryPage
                    page={page}
                    side={side}
                    highlightedSlug={highlightedSlug}
                    favourites={favourites}
                    onToggleFavourite={onToggleFavourite}
                    onViewPhoto={onViewPhoto}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }
);

MenuBook.displayName = 'MenuBook';
