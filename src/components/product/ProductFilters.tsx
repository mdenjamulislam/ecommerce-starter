"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback } from "react";
import type { ProductSort } from "@/types";

const CATEGORIES = ["Apparel", "Electronics", "Home", "Accessories"];

export function ProductFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentCategory = searchParams.get("category") ?? "";
  const currentSort = (searchParams.get("sort") as ProductSort) ?? "newest";

  const updateParam = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      router.push(`${pathname}?${params.toString()}`);
    },
    [router, pathname, searchParams]
  );

  return (
    <div className="flex flex-wrap items-center gap-3 py-4">
      <select
        value={currentCategory}
        onChange={(e) => updateParam("category", e.target.value)}
        className="border border-neutral-300 rounded-md px-3 py-2 text-sm"
        aria-label="Filter by category"
      >
        <option value="">All categories</option>
        {CATEGORIES.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <select
        value={currentSort}
        onChange={(e) => updateParam("sort", e.target.value)}
        className="border border-neutral-300 rounded-md px-3 py-2 text-sm"
        aria-label="Sort products"
      >
        <option value="newest">Newest</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="rating">Top Rated</option>
      </select>

      <input
        type="search"
        placeholder="Search products..."
        defaultValue={searchParams.get("search") ?? ""}
        onChange={(e) => updateParam("search", e.target.value)}
        className="border border-neutral-300 rounded-md px-3 py-2 text-sm flex-1 min-w-[200px]"
        aria-label="Search products"
      />
    </div>
  );
}
