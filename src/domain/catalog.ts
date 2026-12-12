import type {
  Article,
  ArticleListItem,
  Car,
  Catalog,
  Product,
  Selection,
} from '@/domain/types';
import { listCatalogs, readCatalog } from '@/mocks/catalogs';

const PRODUCT_PAGE_SIZE = 8;
const PRODUCT_TOTAL = 36;
const ARTICLE_PAGE_SIZE = 10;
const ARTICLE_FEED_LENGTH = 120;

export function resolveCatalogId(
  selection: Selection,
  cars: readonly Car[],
): string {
  if (selection.type !== 'car') {
    return 'general';
  }

  const car = cars.find((item) => item.id === selection.carId);
  if (!car?.catalogId) {
    return 'general';
  }

  return car.catalogId;
}

export function getCatalog(catalogId: string): Catalog {
  return readCatalog(catalogId);
}

export function getArticleFeed(catalogId: string): ArticleListItem[] {
  const catalog = getCatalog(catalogId);

  return Array.from({ length: ARTICLE_FEED_LENGTH }, (_, index) => {
    const seed = catalog.articles[(index * 3) % catalog.articles.length];
    return {
      ...seed,
      listKey: `${catalog.id}-feed-${index}`,
    };
  });
}

export function findProductById(productId: string): Product | null {
  for (const catalog of listCatalogs()) {
    const product = catalog.products.find((item) => item.id === productId);
    if (product) {
      return product;
    }
  }

  return null;
}

export function findArticleById(articleId: string): Article | null {
  for (const catalog of listCatalogs()) {
    const article = catalog.articles.find((item) => item.id === articleId);
    if (article) {
      return article;
    }
  }

  return null;
}

export function findCategoryName(categoryId: string): string | null {
  const category = getCatalog('general').categories.find(
    (item) => item.id === categoryId,
  );
  return category?.name ?? null;
}

export function visibleProductCount(loadedPages: number): number {
  return Math.min(loadedPages * PRODUCT_PAGE_SIZE, PRODUCT_TOTAL);
}

export function visibleArticleCount(loadedPages: number): number {
  return Math.min(loadedPages * ARTICLE_PAGE_SIZE, ARTICLE_FEED_LENGTH);
}
