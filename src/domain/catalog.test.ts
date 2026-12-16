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

describe('catalog contents', () => {
  const general = getCatalog('general');
  const bmw = getCatalog('bmw-3');

  it('builds 50 products, 12 categories, and 8 article seeds', () => {
    expect(general.products).toHaveLength(50);
    expect(general.categories).toHaveLength(12);
    expect(general.articles).toHaveLength(8);
  });

  it('keeps the shop gross price and gives each car a different first product', () => {
    expect(general.products[0].id).not.toBe(bmw.products[0].id);
    expect(general.products[0].price).toBe(133.7);
    expect(general.products[0].manufacturer).toBe('MAXGEAR');
    expect(bmw.products[0].name).not.toBe(general.products[0].name);
    expect(bmw.products[0].imageUrls[0]).not.toBe(
      general.products[0].imageUrls[0],
    );
  });

  it('uses the shop photo for every frame of the sheet', () => {
    const photo = 'https://static.pl.autofixer.com/products/1487126/0.webp';

    expect(general.products[0].imageUrls).toEqual([photo, photo, photo]);
  });

  it('lists caliper specs and different labels on the rear pads', () => {
    const caliper = general.products.find(
      (product) => product.articleNumber === '82-1026',
    );
    const pads = general.products.find(
      (product) => product.articleNumber === 'P 85 020',
    );

    expect(caliper?.specs.map((spec) => spec.label)).toEqual([
      'Średnica tłoka',
      'Strona zabudowy',
      'Typ tarczy hamulcowej',
      'Typ zacisku hamulca',
    ]);
    expect(pads?.specs.map((spec) => spec.label)).toEqual([
      'Szerokość',
      'Wysokość',
      'Styk ostrzegawczy o zużyciu',
      'Grubość',
      'System hamulcowy',
    ]);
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

  it('finds shared category names and the same icons in every catalog', () => {
    const general = getCatalog('general');
    const bmw = getCatalog('bmw-3');

    expect(findCategoryName('brakes')).toBe('Hamulce');
    expect(findCategoryName('clutches')).toBe('Sprzęgła');
    expect(findCategoryName('transmission')).toBeNull();
    expect(bmw.categories.map((category) => category.id)).toEqual(
      general.categories.map((category) => category.id),
    );
    expect(general.categories[0]?.imageUrl).toBe(
      'https://static.pl.autofixer.com/icons/categories/hamulce-1.webp',
    );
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

  it('keeps article titles free of the selected car name', () => {
    expect(getArticleFeed('bmw-3')[0].title).toBe(
      'Jak rozpoznać zużyte klocki',
    );
    expect(getArticleFeed('bmw-3')[0].title).not.toContain('BMW');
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
  it('caps products at 50', () => {
    expect(visibleProductCount(1)).toBe(8);
    expect(visibleProductCount(7)).toBe(50);
  });

  it('caps articles at 120', () => {
    expect(visibleArticleCount(1)).toBe(10);
    expect(visibleArticleCount(12)).toBe(120);
  });
});
