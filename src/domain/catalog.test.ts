import {
  findArticleById,
  findCategoryName,
  findProductById,
  getArticleFeed,
  getCatalog,
  resolveCatalogId,
  visibleArticleCount,
  visibleProductCount,
} from './catalog';
import type { Car } from './types';

const brakeLabels = ['Wysokość', 'Długość', 'Strona zabudowy', 'Grubość'];

describe('catalog contents', () => {
  const general = getCatalog('general');
  const bmw = getCatalog('bmw-3');

  it('builds 36 products, 14 categories, and 8 article seeds', () => {
    expect(general.products).toHaveLength(36);
    expect(general.categories).toHaveLength(14);
    expect(general.articles).toHaveLength(8);
  });

  it('gives BMW its own first product, priced 3 above the general catalog', () => {
    expect(general.products[0].id).not.toBe(bmw.products[0].id);
    expect(bmw.products[0].price).toBe(general.products[0].price + 3);
  });

  it('gives every product three images', () => {
    for (const product of general.products) {
      expect(product.imageUrls).toHaveLength(3);
    }
  });

  it('uses brake-pad specs on the pads and different labels on the oil filter', () => {
    const pads = general.products.find(
      (product) => product.name === 'Klocki hamulcowe',
    );
    const oilFilter = general.products.find(
      (product) => product.name === 'Filtr oleju',
    );

    expect(pads?.specs.map((spec) => spec.label)).toEqual(brakeLabels);
    expect(oilFilter?.specs.map((spec) => spec.label)).not.toEqual(brakeLabels);
  });
});

describe('catalog lookup', () => {
  it('resolves the general catalog for all cars and a missing car', () => {
    expect(resolveCatalogId({ type: 'all' }, [])).toBe('general');
    expect(resolveCatalogId({ type: 'car', carId: 'missing' }, [])).toBe(
      'general',
    );
  });

  it('resolves the catalog stored on the car', () => {
    const car: Car = {
      id: 'car-1',
      vin: 'WVWZZZ1KZAW123456',
      brand: 'Volkswagen',
      model: 'Golf',
      year: 2018,
      catalogId: 'vw-golf',
      engineType: 'R4',
      fuel: 'Benzyna',
      displacement: '1.5',
      power: '110 kW',
    };

    expect(resolveCatalogId({ type: 'car', carId: 'car-1' }, [car])).toBe(
      'vw-golf',
    );
  });

  it('returns the general catalog for an unknown catalog id', () => {
    expect(getCatalog('missing').id).toBe('general');
    expect(getCatalog('missing').products[0].id).toBe(
      getCatalog('general').products[0].id,
    );
  });

  it('finds a product by id and returns null otherwise', () => {
    expect(findProductById('bmw-3-p-1')?.id).toBe('bmw-3-p-1');
    expect(findProductById('missing')).toBeNull();
  });

  it('finds shared category names', () => {
    expect(findCategoryName('brakes')).toBe('Hamulce');
    expect(findCategoryName('transmission')).toBe('Skrzynia biegów');
  });
});

describe('article feed', () => {
  it('builds 120 items with different neighbors and a repeated seed id', () => {
    const feed = getArticleFeed('general');

    expect(feed).toHaveLength(120);
    for (let index = 1; index < feed.length; index += 1) {
      expect(feed[index].title).not.toBe(feed[index - 1].title);
    }
    expect(feed.slice(1).some((item) => item.id === feed[0].id)).toBe(true);
  });

  it('names the first BMW article after the car', () => {
    expect(getArticleFeed('bmw-3')[0].title).toContain('BMW Seria 3');
  });

  it('keeps local html on the first six seeds and Wikipedia on the last two', () => {
    const articles = getCatalog('general').articles;

    expect(
      articles.slice(0, 6).every((article) => article.source.type === 'html'),
    ).toBe(true);
    expect(articles[6].source).toEqual({
      type: 'url',
      url: 'https://pl.wikipedia.org/wiki/Hamulec',
    });
    expect(articles[7].source).toEqual({
      type: 'url',
      url: 'https://pl.wikipedia.org/wiki/Olej_silnikowy',
    });
  });

  it('finds an article seed and returns null for an unknown id', () => {
    const seed = getCatalog('general').articles.find(
      (article) => article.id === 'general-article-1',
    );

    expect(findArticleById('general-article-1')).toEqual(seed);
    expect(findArticleById('missing')).toBeNull();
  });
});

describe('visible page counts', () => {
  it('caps products at 36', () => {
    expect(visibleProductCount(1)).toBe(8);
    expect(visibleProductCount(5)).toBe(36);
  });

  it('caps articles at 120', () => {
    expect(visibleArticleCount(1)).toBe(10);
    expect(visibleArticleCount(12)).toBe(120);
  });
});
