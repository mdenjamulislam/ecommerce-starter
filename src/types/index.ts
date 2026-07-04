export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number; // cents
  imageUrl: string;
  category: string;
  stock: number;
  rating: number;
}

export interface CartItem {
  productId: string;
  name: string;
  slug: string;
  price: number;
  imageUrl: string;
  quantity: number;
  maxStock: number;
}

export type ProductSort = "newest" | "price-asc" | "price-desc" | "rating";

export interface ProductFilters {
  category?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: ProductSort;
}

// Discriminated union for async API states — use this pattern everywhere
// instead of separate loading/error/data booleans.
export type AsyncState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };
