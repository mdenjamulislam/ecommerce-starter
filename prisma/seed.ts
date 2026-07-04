import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const categories = ["Apparel", "Electronics", "Home", "Accessories"];

const products = [
  {
    name: "Classic Canvas Tote",
    slug: "classic-canvas-tote",
    description: "A durable everyday tote made from heavyweight cotton canvas.",
    price: 3200,
    imageUrl: "https://picsum.photos/seed/tote/600/600",
    category: "Accessories",
    stock: 42,
    rating: 4.5,
  },
  {
    name: "Wireless Earbuds Pro",
    slug: "wireless-earbuds-pro",
    description: "Noise-cancelling earbuds with 30-hour battery life.",
    price: 8900,
    imageUrl: "https://picsum.photos/seed/earbuds/600/600",
    category: "Electronics",
    stock: 15,
    rating: 4.7,
  },
  {
    name: "Minimalist Desk Lamp",
    slug: "minimalist-desk-lamp",
    description: "Adjustable LED desk lamp with three brightness settings.",
    price: 4500,
    imageUrl: "https://picsum.photos/seed/lamp/600/600",
    category: "Home",
    stock: 0,
    rating: 4.2,
  },
  {
    name: "Organic Cotton Tee",
    slug: "organic-cotton-tee",
    description: "Soft, breathable tee made from 100% organic cotton.",
    price: 2400,
    imageUrl: "https://picsum.photos/seed/tee/600/600",
    category: "Apparel",
    stock: 88,
    rating: 4.4,
  },
];

async function main() {
  console.log("Seeding database...");
  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    });
  }
  console.log(`Seeded ${products.length} products.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

export { categories };
