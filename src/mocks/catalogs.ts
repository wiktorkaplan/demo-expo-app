import type { Article, Catalog, Category, Product } from '@/domain/types';
import { vehicleTemplates } from '@/mocks/vehicles';

const CATALOG_IDS = [
  'general',
  'bmw-3',
  'vw-golf',
  'toyota-corolla',
  'audi-a4',
] as const;

const MANUFACTURERS = ['Bosch', 'TRW', 'Mann', 'Febi', 'NGK', 'Valeo'] as const;

const PRODUCT_FEATURES: [string, string] = [
  'Montaż bez przeróbek',
  'Część zamienna',
];

const DEMO_SENTENCE = 'W tej wersji demonstracyjnej treść jest lokalna.';

const BRAKE_ARTICLE_URL = 'https://pl.wikipedia.org/wiki/Hamulec';
const OIL_ARTICLE_URL = 'https://pl.wikipedia.org/wiki/Olej_silnikowy';

type Spec = { label: string; value: string };

type ProductBase = {
  name: string;
  price: number;
  specs: Spec[];
};

const PRODUCT_BASES: ProductBase[] = [
  {
    name: 'Klocki hamulcowe',
    price: 189.9,
    specs: [
      { label: 'Wysokość', value: '72 mm' },
      { label: 'Długość', value: '155 mm' },
      { label: 'Strona zabudowy', value: 'oś przednia' },
      { label: 'Grubość', value: '20 mm' },
    ],
  },
  {
    name: 'Tarcze hamulcowe',
    price: 246.5,
    specs: [
      { label: 'Średnica', value: '288 mm' },
      { label: 'Grubość', value: '25 mm' },
      { label: 'Otwory', value: '5' },
    ],
  },
  {
    name: 'Filtr oleju',
    price: 42.99,
    specs: [
      { label: 'Wysokość', value: '86 mm' },
      { label: 'Średnica', value: '76 mm' },
      { label: 'Gwint', value: 'M20' },
    ],
  },
  {
    name: 'Filtr kabinowy',
    price: 67,
    specs: [
      { label: 'Długość', value: '240 mm' },
      { label: 'Szerokość', value: '210 mm' },
      { label: 'Wysokość', value: '20 mm' },
    ],
  },
  {
    name: 'Olej silnikowy 5W-30',
    price: 159,
    specs: [
      { label: 'Lepkość', value: '5W-30' },
      { label: 'Pojemność', value: '5 l' },
      { label: 'Specyfikacja', value: 'ACEA C3' },
    ],
  },
  {
    name: 'Amortyzator',
    price: 312.5,
    specs: [
      { label: 'Oś', value: 'przednia' },
      { label: 'Rodzaj', value: 'gazowy' },
      { label: 'Długość', value: '520 mm' },
    ],
  },
  {
    name: 'Świeca zapłonowa',
    price: 28.9,
    specs: [
      { label: 'Gwint', value: 'M14' },
      { label: 'Odstęp', value: '0,9 mm' },
      { label: 'Moment', value: '25 Nm' },
    ],
  },
  {
    name: 'Akumulator',
    price: 429,
    specs: [
      { label: 'Pojemność', value: '70 Ah' },
      { label: 'Prąd rozruchowy', value: '680 A' },
      { label: 'Napięcie', value: '12 V' },
    ],
  },
  {
    name: 'Pasek wielorowkowy',
    price: 86.4,
    specs: [
      { label: 'Długość', value: '1195 mm' },
      { label: 'Żebra', value: '6' },
    ],
  },
  {
    name: 'Pompa wody',
    price: 274,
    specs: [
      { label: 'Średnica', value: '70 mm' },
      { label: 'Łopatki', value: '8' },
    ],
  },
  {
    name: 'Wycieraczki przód',
    price: 54.99,
    specs: [
      { label: 'Długość', value: '600 mm' },
      { label: 'Mocowanie', value: 'hak' },
    ],
  },
  {
    name: 'Żarówka H7',
    price: 39.5,
    specs: [
      { label: 'Typ', value: 'H7' },
      { label: 'Moc', value: '55 W' },
      { label: 'Napięcie', value: '12 V' },
    ],
  },
];

const CATEGORIES: { id: string; name: string }[] = [
  { id: 'brakes', name: 'Hamulce' },
  { id: 'filters', name: 'Filtry' },
  { id: 'fluids', name: 'Oleje i płyny' },
  { id: 'suspension', name: 'Zawieszenie' },
  { id: 'engine', name: 'Silnik' },
  { id: 'electric', name: 'Elektryka' },
  { id: 'climate', name: 'Klimatyzacja' },
  { id: 'exhaust', name: 'Wydech' },
  { id: 'body', name: 'Nadwozie' },
  { id: 'lighting', name: 'Oświetlenie' },
  { id: 'wipers', name: 'Wycieraczki' },
  { id: 'accessories', name: 'Akcesoria' },
  { id: 'transmission', name: 'Skrzynia biegów' },
  { id: 'steering', name: 'Układ kierowniczy' },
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

function variantName(name: string, variantIndex: number): string {
  if (variantIndex === 1) {
    return `${name} (przód)`;
  }

  if (variantIndex === 2) {
    return `${name} (tył)`;
  }

  return name;
}

function variantSpecValue(value: string, variantIndex: number): string {
  if (variantIndex !== 2) {
    return value;
  }

  return value.replace(/przednia/g, 'tylna').replace(/przód/g, 'tył');
}

function articleDocument(
  title: string,
  excerpt: string,
  imageUrl: string,
): string {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"></head><body><h1>${title}</h1><p>${excerpt}</p><p>${DEMO_SENTENCE}</p><img src="${imageUrl}" alt=""></body></html>`;
}

function buildProducts(catalogId: string, catalogIndex: number): Product[] {
  const products: Product[] = [];

  PRODUCT_BASES.forEach((base, baseIndex) => {
    for (let variantIndex = 0; variantIndex < 3; variantIndex += 1) {
      const productNumber = baseIndex * 3 + variantIndex + 1;
      const productIndex = productNumber - 1;
      const id = `${catalogId}-p-${productNumber}`;
      const imageUrls: [string, string, string] = [
        catalogPhoto(`${id}-1`),
        catalogPhoto(`${id}-2`),
        catalogPhoto(`${id}-3`),
      ];

      products.push({
        id,
        name: variantName(base.name, variantIndex),
        manufacturer:
          MANUFACTURERS[(productIndex + catalogIndex) % MANUFACTURERS.length],
        price: base.price + catalogIndex * 3 + variantIndex * 15,
        articleNumber: `AF-${catalogIndex}-${productNumber}`,
        ean: `${catalogIndex}${String(productNumber).padStart(12, '0')}`,
        imageUrls,
        features: [PRODUCT_FEATURES[0], PRODUCT_FEATURES[1]],
        specs: base.specs.map((spec) => ({
          label: spec.label,
          value: variantSpecValue(spec.value, variantIndex),
        })),
        condition: 'Nowy',
        internalNumber: `INT-${id}`,
      });
    }
  });

  return products;
}

function buildCategories(catalogId: string): Category[] {
  return CATEGORIES.map((category) => ({
    id: category.id,
    name: category.name,
    imageUrl: catalogPhoto(`${catalogId}-${category.id}`),
  }));
}

function buildArticles(catalogId: string): Article[] {
  const vehicle = vehicleTemplates.find(
    (template) => template.catalogId === catalogId,
  );

  return ARTICLE_TITLES.map((baseTitle, index) => {
    const title =
      vehicle && index < 4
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

function buildCatalog(catalogId: string, catalogIndex: number): Catalog {
  return {
    id: catalogId,
    products: buildProducts(catalogId, catalogIndex),
    categories: buildCategories(catalogId),
    articles: buildArticles(catalogId),
  };
}

const catalogs = new Map<string, Catalog>(
  CATALOG_IDS.map((catalogId, catalogIndex) => [
    catalogId,
    buildCatalog(catalogId, catalogIndex),
  ]),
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
