import type { Article, Catalog, Category, Product } from '@/domain/types';
import { vehicleTemplates } from './vehicles';

const CATALOG_IDS = [
  'general',
  'bmw-3',
  'vw-golf',
  'toyota-corolla',
  'audi-a4',
] as const;

const DEMO_SENTENCE = 'W tej wersji demonstracyjnej treść jest lokalna.';

const BRAKE_ARTICLE_URL = 'https://pl.wikipedia.org/wiki/Hamulec';
const OIL_ARTICLE_URL = 'https://pl.wikipedia.org/wiki/Olej_silnikowy';

type Spec = { label: string; value: string };

type ListedProduct = {
  name: string;
  manufacturer: string;
  price: number;
  articleNumber: string;
  ean: string;
  internalNumber: string;
  imageUrl: string;
  features: [string, string];
  specs: Spec[];
};

const LISTED_PRODUCTS: ListedProduct[] = [
  {
    name: 'Zacisk hamulca',
    manufacturer: 'MAXGEAR',
    price: 133.7,
    articleNumber: '82-1026',
    ean: '5903766336527',
    internalNumber: '1487126',
    imageUrl: 'https://static.pl.autofixer.com/products/1487126/0.webp',
    features: ['Tłok 60 mm', 'Oś przednia, z prawej'],
    specs: [
      { label: 'Średnica tłoka', value: '60 mm' },
      { label: 'Strona zabudowy', value: 'Oś przednia, z prawej, przed osią' },
      { label: 'Typ tarczy hamulcowej', value: 'wentylowany' },
      {
        label: 'Typ zacisku hamulca',
        value: 'Zacisk pływający, 1-tłoczkowy',
      },
    ],
  },
  {
    name: '2x Zaciski hamulca przód L+P do CITROËN, PEUGEOT, DS DS4 I',
    manufacturer: 'MAXGEAR',
    price: 267.4,
    articleNumber: '',
    ean: '',
    internalNumber: '6672',
    imageUrl: 'https://static.pl.autofixer.com/products/1487126/0.webp',
    features: ['Oś przednia, prawa i lewa', 'Zacisk pływający'],
    specs: [
      {
        label: 'Zestaw zawiera',
        value: '1x Zacisk hamulca MAXGEAR, 1x Zacisk hamulca MAXGEAR',
      },
      { label: 'Producent', value: 'MAXGEAR' },
      { label: 'Seria', value: 'Standard' },
      { label: 'Kategoria', value: 'Economy' },
      { label: 'Maksymalna temperatura robocza', value: '200°C' },
      { label: 'Zalecana wymiana parami', value: 'Tak' },
      { label: 'Trwałość', value: 'Niższa niż OE' },
      { label: 'Styl jazdy', value: 'Spokojny' },
      {
        label: 'Certyfikaty',
        value: 'ISO 9001, IATF 16949, ISO 14001, ECE R90',
      },
      { label: 'Średnica tłoka', value: '60 mm' },
      { label: 'Strona zabudowy', value: 'Oś przednia, prawa i lewa' },
      { label: 'Typ tarczy hamulcowej', value: 'wentylowany' },
      {
        label: 'Typ zacisku hamulca',
        value: 'Zacisk pływający, 1-tłoczkowy',
      },
    ],
  },
  {
    name: 'Klocki hamulcowe tył',
    manufacturer: 'BREMBO',
    price: 72.94,
    articleNumber: 'P 85 020',
    ean: '8020584058237',
    internalNumber: '923974',
    imageUrl: 'https://static.pl.autofixer.com/products/923974/0.webp',
    features: ['Szerokość 87 mm', 'Grubość 17 mm'],
    specs: [
      { label: 'Szerokość', value: '87 mm' },
      { label: 'Wysokość', value: '53 mm' },
      { label: 'Styk ostrzegawczy o zużyciu', value: 'bez styku zużycia' },
      { label: 'Grubość', value: '17 mm' },
      { label: 'System hamulcowy', value: 'Lucas' },
    ],
  },
  {
    name: 'Zestaw naprawczy prowadnic zacisku hamulca tył',
    manufacturer: 'AUTOFREN SEINSA',
    price: 27.12,
    articleNumber: 'D7214C',
    ean: '8430320209708',
    internalNumber: '606498',
    imageUrl: 'https://static.pl.autofixer.com/products/606498/0.webp',
    features: ['Średnica 8 mm', 'Oś tylna'],
    specs: [{ label: 'Średnica', value: '8 mm' }],
  },
  {
    name: 'Zestaw naprawczy zacisku hamulca',
    manufacturer: 'AUTOFREN SEINSA',
    price: 70.49,
    articleNumber: 'D4846C',
    ean: '8430320065236',
    internalNumber: '488247',
    imageUrl: 'https://static.pl.autofixer.com/products/488247/0.webp',
    features: ['Średnica 38 mm', 'Zacisk hamulca'],
    specs: [{ label: 'Średnica', value: '38 mm' }],
  },
  {
    name: 'Zestaw naprawczy prowadnic zacisku hamulca',
    manufacturer: 'QUICK BRAKE',
    price: 24.4,
    articleNumber: '113-1355X',
    ean: '5706021067439',
    internalNumber: '792329',
    imageUrl: 'https://static.pl.autofixer.com/products/792329/1.webp',
    features: ['Ilość na oś 2', 'Prowadnice zacisku'],
    specs: [{ label: 'Ilość na oś', value: '2' }],
  },
  {
    name: '2 x Zestaw prowadnic zacisku hamulca do ABARTH, ALFA ROMEO',
    manufacturer: 'QUICK BRAKE',
    price: 48.8,
    articleNumber: '',
    ean: '',
    internalNumber: '64946',
    imageUrl: 'https://static.pl.autofixer.com/products/64946/0.webp',
    features: ['2x zestaw tulei prowadzących', 'Ilość na oś 2'],
    specs: [
      {
        label: 'Zestaw zawiera',
        value: '2x Zestaw tulei prowadzących, zacisk hamulca QUICK BRAKE',
      },
      { label: 'Ilość na oś', value: '2' },
    ],
  },
  {
    name: 'Zestaw naprawczy prowadnic zacisku hamulca przód',
    manufacturer: 'MAXGEAR',
    price: 16.96,
    articleNumber: '49-1363',
    ean: '5902659752239',
    internalNumber: '1495077',
    imageUrl: 'https://static.pl.autofixer.com/products/1495077/0.webp',
    features: ['Oś przednia', 'Prowadnice zacisku'],
    specs: [{ label: 'Strona zabudowy', value: 'Oś przednia' }],
  },
  {
    name: '2 x Zestaw prowadnic zacisku hamulca do ALFA ROMEO, AUDI, CITROËN',
    manufacturer: 'MAXGEAR',
    price: 33.92,
    articleNumber: '',
    ean: '',
    internalNumber: '94899',
    imageUrl: 'https://static.pl.autofixer.com/products/94899/0.webp',
    features: ['2 produkty', 'Prowadnice zacisku'],
    specs: [{ label: 'Zestaw zawiera', value: '2 produkty' }],
  },
  {
    name: 'Odpowietrznik hamulca M10x1',
    manufacturer: 'QUICK BRAKE',
    price: 1.27,
    articleNumber: '0039',
    ean: '5706021008777',
    internalNumber: '1174315',
    imageUrl: 'https://static.pl.autofixer.com/products/1174315/1.webp',
    features: ['Gwint M10x1', '1 sztuka lub opakowanie 5 szt.'],
    specs: [
      { label: 'Gwint', value: 'M10x1' },
      { label: 'Warianty', value: '1 sztuka, opakowanie 5 szt.' },
    ],
  },
];

const CATEGORIES: Category[] = [
  {
    id: 'brakes',
    name: 'Hamulce',
    imageUrl: 'https://static.pl.autofixer.com/icons/categories/hamulce-1.webp',
  },
  {
    id: 'shock-absorbers',
    name: 'Amortyzatory',
    imageUrl:
      'https://static.pl.autofixer.com/icons/categories/amortyzatory-zawieszenia-2.webp',
  },
  {
    id: 'suspension',
    name: 'Zawieszenie',
    imageUrl:
      'https://static.pl.autofixer.com/icons/categories/zawieszenia-i-amortyzatory-1.webp',
  },
  {
    id: 'fluids',
    name: 'Oleje płyny i chemia',
    imageUrl:
      'https://static.pl.autofixer.com/icons/categories/oleje-smary-i-plyny-1.webp',
  },
  {
    id: 'filters',
    name: 'Filtry',
    imageUrl: 'https://static.pl.autofixer.com/icons/categories/filtry-1.webp',
  },
  {
    id: 'clutches',
    name: 'Sprzęgła',
    imageUrl:
      'https://static.pl.autofixer.com/icons/categories/sprzegla-1.webp',
  },
  {
    id: 'electric',
    name: 'Elektryka',
    imageUrl:
      'https://static.pl.autofixer.com/icons/categories/elektryka-1.webp',
  },
  {
    id: 'cooling',
    name: 'Układ chłodzenia',
    imageUrl:
      'https://static.pl.autofixer.com/icons/categories/chlodzenie-1.webp',
  },
  {
    id: 'climate',
    name: 'Klimatyzacja',
    imageUrl:
      'https://static.pl.autofixer.com/icons/categories/klimatyzacja-i-ogrzewanie-1.webp',
  },
  {
    id: 'engines',
    name: 'Silniki i osprzęt',
    imageUrl: 'https://static.pl.autofixer.com/icons/categories/silniki-1.webp',
  },
  {
    id: 'exhaust',
    name: 'Układ wydechowy',
    imageUrl: 'https://static.pl.autofixer.com/icons/categories/wydechy-1.webp',
  },
  {
    id: 'body',
    name: 'Karoseria',
    imageUrl:
      'https://static.pl.autofixer.com/icons/categories/karoseria-1.webp',
  },
];

const ARTICLE_TITLES = [
  'Jak rozpoznać zużyte klocki',
  'Kiedy wymieniać olej',
  'Co psuje się w zawieszeniu',
  'Akumulator zimą',
  'Filtr kabinowy a zaparowane szyby',
  'Tarcze po kilku sezonach',
  'Hamulec na Wikipedii',
  'Olej silnikowy na Wikipedii',
];

function catalogPhoto(seed: string): string {
  return `https://picsum.photos/seed/autofixer-${seed}/640/480`;
}

function articleDocument(
  title: string,
  excerpt: string,
  imageUrl: string,
): string {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"></head><body><h1>${title}</h1><p>${excerpt}</p><p>${DEMO_SENTENCE}</p><img src="${imageUrl}" alt=""></body></html>`;
}

const CATALOG_PRODUCT_COUNT = 50;

function duplicateProducts(
  source: ListedProduct[],
  total: number,
): ListedProduct[] {
  const copies = [...source];
  let state = 20261214;

  while (copies.length < total) {
    const pool = [...source];
    for (let index = pool.length - 1; index > 0; index -= 1) {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      const swapIndex = state % (index + 1);
      const current = pool[index];
      pool[index] = pool[swapIndex];
      pool[swapIndex] = current;
    }
    copies.push(...pool);
  }

  return copies.slice(0, total);
}

const CATALOG_PRODUCTS = duplicateProducts(
  LISTED_PRODUCTS,
  CATALOG_PRODUCT_COUNT,
);

const CAR_CATALOG_SHIFT: Record<string, number> = {
  'bmw-3': 2,
  'vw-golf': 5,
  'toyota-corolla': 8,
  'audi-a4': 11,
};

function buildProducts(catalogId: string): Product[] {
  const shift = CAR_CATALOG_SHIFT[catalogId] ?? 0;
  const products =
    shift === 0
      ? CATALOG_PRODUCTS
      : [...CATALOG_PRODUCTS.slice(shift), ...CATALOG_PRODUCTS.slice(0, shift)];

  return products.map((product, index) => {
    const imageUrl =
      shift === 0
        ? product.imageUrl
        : `https://picsum.photos/seed/autofixer-${catalogId}-${index}/640/480`;

    return {
      id: `${catalogId}-p-${index + 1}`,
      name: product.name,
      manufacturer: product.manufacturer,
      price: product.price,
      articleNumber: product.articleNumber,
      ean: product.ean,
      imageUrls: [imageUrl, imageUrl, imageUrl],
      features: [product.features[0], product.features[1]],
      specs: product.specs.map((spec) => ({ ...spec })),
      condition: 'Nowy',
      internalNumber: product.internalNumber,
    };
  });
}

function buildCategories(): Category[] {
  return CATEGORIES.map((category) => ({ ...category }));
}

function buildArticles(catalogId: string): Article[] {
  const vehicle = vehicleTemplates.find(
    (template) => template.catalogId === catalogId,
  );

  return ARTICLE_TITLES.map((baseTitle, index) => {
    const title = vehicle
      ? `${baseTitle} — ${vehicle.brand} ${vehicle.model}`
      : baseTitle;
    const id = `${catalogId}-article-${index + 1}`;
    const excerpt = `W warsztacie warto wiedzieć: ${title}.`;
    const imageUrl = catalogPhoto(id);
    const source =
      index === 6
        ? { type: 'url' as const, url: BRAKE_ARTICLE_URL }
        : index === 7
          ? { type: 'url' as const, url: OIL_ARTICLE_URL }
          : {
              type: 'html' as const,
              html: articleDocument(title, excerpt, imageUrl),
            };

    return { id, title, excerpt, imageUrl, source };
  });
}

function buildCatalog(catalogId: string): Catalog {
  return {
    id: catalogId,
    products: buildProducts(catalogId),
    categories: buildCategories(),
    articles: buildArticles(catalogId),
  };
}

const catalogs = new Map<string, Catalog>(
  CATALOG_IDS.map((catalogId) => [catalogId, buildCatalog(catalogId)]),
);

const storedGeneralCatalog = catalogs.get('general');

if (!storedGeneralCatalog) {
  throw new Error('General catalog is missing');
}

const generalCatalog: Catalog = storedGeneralCatalog;

export function readCatalog(catalogId: string): Catalog {
  return catalogs.get(catalogId) ?? generalCatalog;
}

export function listCatalogs(): readonly Catalog[] {
  return [...catalogs.values()];
}
