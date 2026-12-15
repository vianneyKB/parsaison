export type Money = {
  price: number;
  regular: number;
  sale: number | null;
  symbol: string;
};

export type ProductImage = { src: string; alt: string };

export type ProductAttribute = {
  name: string;
  taxonomy: string;
  hasVariations: boolean;
  terms: { name: string; slug: string }[];
};

export type ProductVariation = {
  id: number;
  attributes: { name: string; value: string }[];
};

export type Category = {
  id: number;
  name: string;
  slug: string;
  parent: number;
  count: number;
  image: string | null;
};

export type Product = {
  id: number;
  name: string;
  slug: string;
  type: string;
  permalink: string;
  shortDescription: string;
  description: string;
  money: Money;
  onSale: boolean;
  images: ProductImage[];
  categories: { id: number; name: string; slug: string }[];
  attributes: ProductAttribute[];
  variations: ProductVariation[];
  inStock: boolean;
  stockText: string;
  purchasable: boolean;
};

export type Store = {
  id: number;
  name: string;
  slug: string;
  banner: string | null;
  avatar: string | null;
  city: string | null;
  country: string | null;
  productIds: number[];
};
