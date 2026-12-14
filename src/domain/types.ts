export type Selection = { type: 'all' } | { type: 'car'; carId: string };

export type VehicleTemplate = {
  brand: string;
  model: string;
  year: number;
  catalogId: string;
  engineType: string;
  fuel: string;
  displacement: string;
  power: string;
};

export type Car = VehicleTemplate & { id: string; vin: string };

export type Product = {
  id: string;
  name: string;
  manufacturer: string;
  price: number;
  articleNumber: string;
  ean: string;
  imageUrls: [string, string, string];
  features: [string, string];
  specs: { label: string; value: string }[];
  condition: string;
  internalNumber: string;
};

export type Category = { id: string; name: string; imageUrl: string };

export type Article = {
  id: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  source: { type: 'html'; html: string } | { type: 'url'; url: string };
};

export type ArticleListItem = Article & { listKey: string };

export type Catalog = {
  id: string;
  products: Product[];
  categories: Category[];
  articles: Article[];
};

export type CartLines = Record<string, number>;

export type VinInputState =
  | { status: 'empty' }
  | { status: 'incomplete' }
  | { status: 'invalid' }
  | { status: 'duplicate' }
  | { status: 'valid' };

export type SearchState = {
  query: string;
  categoryId: string | null;
  shouldFocusQuery: boolean;
};

export type DisplayedCatalog =
  { status: 'loading' } | { status: 'ready'; catalog: Catalog };
