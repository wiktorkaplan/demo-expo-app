import { useCallback, useEffect, useRef, useState } from 'react';
import { getArticleFeed, visibleArticleCount } from '@/domain/catalog';
import type { ArticleListItem } from '@/domain/types';

const NEAR_END_DISTANCE = 400;
const ARTICLE_FEED_LENGTH = 120;

export function useArticleWindow(catalogId: string): {
  articles: ArticleListItem[];
  appendIfNearEnd: (distanceFromEnd: number, contentHeight: number) => void;
} {
  const [pages, setPages] = useState(1);
  const [activeCatalogId, setActiveCatalogId] = useState(catalogId);
  const pagesRef = useRef(pages);
  const heightAtAppendRef = useRef<number | null>(null);

  if (activeCatalogId !== catalogId) {
    setActiveCatalogId(catalogId);
    setPages(1);
  }

  useEffect(() => {
    pagesRef.current = pages;
  }, [pages]);

  useEffect(() => {
    heightAtAppendRef.current = null;
  }, [catalogId]);

  const appendIfNearEnd = useCallback(
    (distanceFromEnd: number, contentHeight: number) => {
      if (heightAtAppendRef.current !== null) {
        if (contentHeight <= heightAtAppendRef.current) {
          return;
        }

        heightAtAppendRef.current = null;
      }

      if (distanceFromEnd >= NEAR_END_DISTANCE) {
        return;
      }

      const currentPages = pagesRef.current;
      const visible = visibleArticleCount(currentPages);
      if (visible >= ARTICLE_FEED_LENGTH) {
        return;
      }

      if (visibleArticleCount(currentPages + 1) === visible) {
        return;
      }

      heightAtAppendRef.current = contentHeight;
      setPages(currentPages + 1);
    },
    [],
  );

  const articles = getArticleFeed(catalogId).slice(
    0,
    visibleArticleCount(pages),
  );

  return { articles, appendIfNearEnd };
}
