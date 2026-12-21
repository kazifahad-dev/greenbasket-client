export type Product = {
  _id: string;
  name: string;
  image: string;
  unit: string;
  price: number;
  discountPrice?: number | null;
  stock: number;
  description?: string;
  category?: { _id: string; name: string } | null;
  store?: { _id: string; name: string; address?: string } | null;
};

export type Category = { _id: string; name: string; image?: string };

export function finalPrice(p: Pick<Product, "price" | "discountPrice">) {
  return p.discountPrice ?? p.price;
}

export function discountPercent(p: Pick<Product, "price" | "discountPrice">) {
  if (p.discountPrice == null || p.discountPrice >= p.price) return 0;
  return Math.round(((p.price - p.discountPrice) / p.price) * 100);
}