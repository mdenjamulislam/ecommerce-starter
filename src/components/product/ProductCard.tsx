import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";

function formatPrice(cents: number): string {
  return (cents / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

export function ProductCard({ product }: { product: Product }) {
  const outOfStock = product.stock === 0;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block rounded-lg border border-neutral-200 overflow-hidden hover:shadow-md transition-shadow"
    >
      <div className="relative aspect-square bg-neutral-100">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-200"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        {outOfStock && (
          <span className="absolute top-2 left-2 bg-neutral-900 text-white text-xs px-2 py-1 rounded">
            Out of stock
          </span>
        )}
      </div>
      <div className="p-3 space-y-1">
        <p className="text-xs text-neutral-500 uppercase tracking-wide">{product.category}</p>
        <h3 className="font-medium text-sm leading-tight line-clamp-2">{product.name}</h3>
        <div className="flex items-center justify-between pt-1">
          <span className="font-semibold">{formatPrice(product.price)}</span>
          <span className="text-xs text-neutral-500">★ {product.rating.toFixed(1)}</span>
        </div>
      </div>
    </Link>
  );
}
