import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductFilters } from "@/components/product/ProductFilters";
import type { Prisma } from "@prisma/client";

export const revalidate = 60; // ISR: re-generate this page at most once a minute

interface PageProps {
  searchParams: {
    category?: string;
    search?: string;
    sort?: string;
    page?: string;
  };
}

const PAGE_SIZE = 12;

function buildOrderBy(sort?: string): Prisma.ProductOrderByWithRelationInput {
  switch (sort) {
    case "price-asc":
      return { price: "asc" };
    case "price-desc":
      return { price: "desc" };
    case "rating":
      return { rating: "desc" };
    default:
      return { createdAt: "desc" };
  }
}

export default async function ProductsPage({ searchParams }: PageProps) {
  const page = Math.max(1, Number(searchParams.page) || 1);

  const where: Prisma.ProductWhereInput = {
    ...(searchParams.category && { category: searchParams.category }),
    ...(searchParams.search && {
      name: { contains: searchParams.search, mode: "insensitive" },
    }),
  };

  const [products, totalCount] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy: buildOrderBy(searchParams.sort),
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    prisma.product.count({ where }),
  ]);

  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-2">Shop</h1>
      <p className="text-neutral-500 text-sm mb-4">{totalCount} products</p>

      <ProductFilters />

      {products.length === 0 ? (
        <div className="py-16 text-center text-neutral-500">
          No products match your filters.
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav className="flex justify-center gap-2 mt-8" aria-label="Pagination">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <a
              key={p}
              href={`?${new URLSearchParams({ ...searchParams, page: String(p) }).toString()}`}
              className={`px-3 py-1.5 rounded-md text-sm border ${
                p === page
                  ? "bg-neutral-900 text-white border-neutral-900"
                  : "border-neutral-300 hover:bg-neutral-100"
              }`}
            >
              {p}
            </a>
          ))}
        </nav>
      )}
    </main>
  );
}
