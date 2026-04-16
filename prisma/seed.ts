import { PrismaPg } from "@prisma/adapter-pg"

import { PrismaClient } from "../src/generated/prisma/client"

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
})

const db = new PrismaClient({ adapter })

const products = [
  {
    name: "Структурированное шерстяное пальто",
    slug: "structured-wool-coat",
    description:
      "Лаконичное шерстяное пальто со свободной линией плеча, глубокими карманами и средней плотностью для повседневных слоев.",
    priceCents: 2800000,
    category: { name: "Верхняя одежда", slug: "outerwear" },
    collection: { name: "Новый сезон", slug: "new-season" },
    images: [
      "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
    ],
    variants: [
      { sku: "COAT-BLK-S", size: "S", color: "Черный", stock: 8 },
      { sku: "COAT-BLK-M", size: "M", color: "Черный", stock: 10 },
      { sku: "COAT-CHR-M", size: "M", color: "Графитовый", stock: 6 },
    ],
  },
  {
    name: "Хлопковая поплиновая рубашка",
    slug: "cotton-poplin-shirt",
    description:
      "Плотная поплиновая рубашка с прямым низом, усиленной планкой и формой, которую удобно носить заправленной или навыпуск.",
    priceCents: 980000,
    category: { name: "Рубашки", slug: "shirts" },
    collection: { name: "Базовый гардероб", slug: "core-wardrobe" },
    images: [
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=80",
    ],
    variants: [
      { sku: "SHIRT-WHT-S", size: "S", color: "Белый", stock: 12 },
      { sku: "SHIRT-WHT-M", size: "M", color: "Белый", stock: 14 },
      { sku: "SHIRT-BLU-L", size: "L", color: "Синий", stock: 9 },
    ],
  },
  {
    name: "Широкие брюки со складками",
    slug: "pleated-wide-trouser",
    description:
      "Широкие брюки с мягкой складкой, аккуратным поясом и свободной посадкой для будней и выходных.",
    priceCents: 1450000,
    category: { name: "Брюки", slug: "trousers" },
    collection: { name: "Базовый гардероб", slug: "core-wardrobe" },
    images: [
      "https://images.unsplash.com/photo-1506629905607-d405d7d3b0d2?auto=format&fit=crop&w=1200&q=80",
    ],
    variants: [
      { sku: "TRS-GRY-30", size: "30", color: "Серый", stock: 7 },
      { sku: "TRS-GRY-32", size: "32", color: "Серый", stock: 10 },
      { sku: "TRS-BLK-32", size: "32", color: "Черный", stock: 5 },
    ],
  },
  {
    name: "Мериносовый джемпер в рубчик",
    slug: "merino-rib-knit",
    description:
      "Тонкий мериносовый трикотаж в рубчик с плотными манжетами и мягкой фактурой для прохладной погоды.",
    priceCents: 1650000,
    category: { name: "Трикотаж", slug: "knitwear" },
    collection: { name: "Новый сезон", slug: "new-season" },
    images: [
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=1200&q=80",
    ],
    variants: [
      { sku: "KNIT-CRE-S", size: "S", color: "Кремовый", stock: 8 },
      { sku: "KNIT-CRE-M", size: "M", color: "Кремовый", stock: 11 },
      { sku: "KNIT-NVY-M", size: "M", color: "Темно-синий", stock: 6 },
    ],
  },
]

async function main() {
  for (const entry of products) {
    const category = await db.category.upsert({
      where: { slug: entry.category.slug },
      update: { name: entry.category.name },
      create: entry.category,
    })

    const collection = await db.collection.upsert({
      where: { slug: entry.collection.slug },
      update: { name: entry.collection.name },
      create: entry.collection,
    })

    const product = await db.product.upsert({
      where: { slug: entry.slug },
      update: {
        name: entry.name,
        description: entry.description,
        priceCents: entry.priceCents,
        isPublished: true,
        categoryId: category.id,
        collectionId: collection.id,
      },
      create: {
        name: entry.name,
        slug: entry.slug,
        description: entry.description,
        priceCents: entry.priceCents,
        isPublished: true,
        categoryId: category.id,
        collectionId: collection.id,
      },
    })

    await db.productImage.deleteMany({ where: { productId: product.id } })
    await db.productImage.createMany({
      data: entry.images.map((url, index) => ({
        productId: product.id,
        url,
        alt: entry.name,
        sortOrder: index,
      })),
    })

    for (const variant of entry.variants) {
      await db.productVariant.upsert({
        where: { sku: variant.sku },
        update: {
          size: variant.size,
          color: variant.color,
          stock: variant.stock,
          productId: product.id,
        },
        create: {
          sku: variant.sku,
          size: variant.size,
          color: variant.color,
          stock: variant.stock,
          productId: product.id,
        },
      })
    }
  }
}

main()
  .then(async () => {
    await db.$disconnect()
  })
  .catch(async (error) => {
    console.error(error)
    await db.$disconnect()
    process.exit(1)
  })
