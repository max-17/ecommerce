import { unstable_cache } from "next/cache"
import { notFound } from "next/navigation"

import { db } from "@/lib/db"
import { resolveProductImageUrl } from "@/lib/product-images"

const productIncludes = {
  category: true,
  collection: true,
  images: {
    orderBy: {
      sortOrder: "asc" as const,
    },
  },
  variants: {
    orderBy: [
      {
        color: "asc" as const,
      },
      {
        size: "asc" as const,
      },
    ],
  },
}

function withResolvedProductImages<T extends { images: { url: string }[] }>(product: T): T {
  return {
    ...product,
    images: product.images.map((image) => ({
      ...image,
      url: resolveProductImageUrl(image.url),
    })),
  }
}

export const getNavData = unstable_cache(
  async () => {
    const [categories, collections] = await Promise.all([
      db.category.findMany({
        orderBy: {
          name: "asc",
        },
      }),
      db.collection.findMany({
        orderBy: {
          name: "asc",
        },
      }),
    ])

    return { categories, collections }
  },
  ["nav-data"],
  {
    tags: ["catalog"],
    revalidate: 300,
  }
)

export async function getPublishedProducts({
  category,
  collection,
  query,
}: {
  category?: string
  collection?: string
  query?: string
}) {
  const normalizedQuery = query?.trim()

  const products = await db.product.findMany({
    where: {
      isPublished: true,
      category: category ? { slug: category } : undefined,
      collection: collection ? { slug: collection } : undefined,
      name: normalizedQuery
        ? {
            contains: normalizedQuery,
            mode: "insensitive",
          }
        : undefined,
    },
    include: productIncludes,
    orderBy: {
      createdAt: "desc",
    },
  })

  return products.map(withResolvedProductImages)
}

export async function getFeaturedProducts() {
  const products = await db.product.findMany({
    where: {
      isPublished: true,
    },
    include: productIncludes,
    orderBy: {
      createdAt: "desc",
    },
    take: 4,
  })

  return products.map(withResolvedProductImages)
}

export async function getProductBySlug(slug: string) {
  const product = await db.product.findUnique({
    where: {
      slug,
      isPublished: true,
    },
    include: productIncludes,
  })

  if (!product) {
    notFound()
  }

  return withResolvedProductImages(product)
}

export async function getAdminProducts() {
  return db.product.findMany({
    include: productIncludes,
    orderBy: {
      updatedAt: "desc",
    },
  })
}

export async function getAdminProduct(id: string) {
  const product = await db.product.findUnique({
    where: { id },
    include: productIncludes,
  })

  if (!product) {
    notFound()
  }

  return product
}

export async function getCatalogControls() {
  const [categories, collections] = await Promise.all([
    db.category.findMany({ orderBy: { name: "asc" } }),
    db.collection.findMany({ orderBy: { name: "asc" } }),
  ])

  return { categories, collections }
}

export async function getUserOrders(userId: string) {
  return db.order.findMany({
    where: { userId },
    include: {
      items: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  })
}

export async function getUserOrder(id: string, userId: string) {
  const order = await db.order.findFirst({
    where: { id, userId },
    include: {
      items: true,
      shippingAddress: true,
    },
  })

  if (!order) {
    notFound()
  }

  return order
}

export async function getAdminOrders() {
  return db.order.findMany({
    include: {
      user: true,
      items: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  })
}

export async function getAdminOrder(id: string) {
  const order = await db.order.findUnique({
    where: { id },
    include: {
      user: true,
      items: true,
      shippingAddress: true,
    },
  })

  if (!order) {
    notFound()
  }

  return order
}
