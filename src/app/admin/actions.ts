"use server"

import { revalidatePath, revalidateTag } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"

import { OrderStatus } from "@/generated/prisma/enums"
import { requireAdmin } from "@/lib/authz"
import { db } from "@/lib/db"
import { slugify } from "@/lib/format"

const productSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2),
  slug: z.string().min(2).optional(),
  description: z.string().min(10),
  priceCents: z.coerce.number().int().min(1),
  isPublished: z.boolean(),
  categoryName: z.string().min(2),
  categorySlug: z.string().min(2).optional(),
  collectionName: z.string().optional(),
  collectionSlug: z.string().optional(),
  imageUrls: z.string().optional(),
  variants: z.string().min(3),
})

function parseLines(value: string | undefined) {
  return (value ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
}

function parseProductForm(formData: FormData) {
  return productSchema.parse({
    id: formData.get("id") || undefined,
    name: formData.get("name"),
    slug: formData.get("slug") || undefined,
    description: formData.get("description"),
    priceCents: formData.get("priceCents"),
    isPublished: formData.get("isPublished") === "on",
    categoryName: formData.get("categoryName"),
    categorySlug: formData.get("categorySlug") || undefined,
    collectionName: formData.get("collectionName") || undefined,
    collectionSlug: formData.get("collectionSlug") || undefined,
    imageUrls: formData.get("imageUrls") || undefined,
    variants: formData.get("variants"),
  })
}

function parseVariants(value: string) {
  return parseLines(value).map((line) => {
    const [sku, size, color, stock] = line.split(",").map((part) => part.trim())

    if (!sku || !size || !color || !stock) {
      throw new Error("Каждая строка варианта должна быть в формате: sku, размер, цвет, остаток.")
    }

    return {
      sku,
      size,
      color,
      stock: Number(stock),
    }
  })
}

async function upsertCatalogRefs(input: ReturnType<typeof parseProductForm>) {
  const category = await db.category.upsert({
    where: {
      slug: input.categorySlug ?? slugify(input.categoryName),
    },
    update: {
      name: input.categoryName,
    },
    create: {
      name: input.categoryName,
      slug: input.categorySlug ?? slugify(input.categoryName),
    },
  })

  const collection =
    input.collectionName && input.collectionName.trim().length > 0
      ? await db.collection.upsert({
          where: {
            slug: input.collectionSlug ?? slugify(input.collectionName),
          },
          update: {
            name: input.collectionName,
          },
          create: {
            name: input.collectionName,
            slug: input.collectionSlug ?? slugify(input.collectionName),
          },
        })
      : null

  return { category, collection }
}

function revalidateCatalog() {
  revalidateTag("catalog", "max")
  revalidatePath("/")
  revalidatePath("/products")
}

export async function createProduct(formData: FormData) {
  await requireAdmin()

  const input = parseProductForm(formData)
  const { category, collection } = await upsertCatalogRefs(input)
  const variants = parseVariants(input.variants)
  const imageUrls = parseLines(input.imageUrls)

  const product = await db.product.create({
    data: {
      name: input.name,
      slug: input.slug ?? slugify(input.name),
      description: input.description,
      priceCents: input.priceCents,
      isPublished: input.isPublished,
      categoryId: category.id,
      collectionId: collection?.id,
      images: {
        create: imageUrls.map((url, index) => ({
          url,
          alt: input.name,
          sortOrder: index,
        })),
      },
      variants: {
        create: variants,
      },
    },
  })

  revalidateCatalog()
  redirect(`/admin/products/${product.id}/edit`)
}

export async function updateProduct(formData: FormData) {
  await requireAdmin()

  const input = parseProductForm(formData)

  if (!input.id) {
    throw new Error("ID товара обязателен.")
  }

  const { category, collection } = await upsertCatalogRefs(input)
  const variants = parseVariants(input.variants)
  const imageUrls = parseLines(input.imageUrls)

  await db.$transaction(async (tx) => {
    await tx.productImage.deleteMany({ where: { productId: input.id } })
    await tx.productVariant.deleteMany({ where: { productId: input.id } })
    await tx.product.update({
      where: { id: input.id },
      data: {
        name: input.name,
        slug: input.slug ?? slugify(input.name),
        description: input.description,
        priceCents: input.priceCents,
        isPublished: input.isPublished,
        categoryId: category.id,
        collectionId: collection?.id,
        images: {
          create: imageUrls.map((url, index) => ({
            url,
            alt: input.name,
            sortOrder: index,
          })),
        },
        variants: {
          create: variants,
        },
      },
    })
  })

  revalidateCatalog()
  revalidatePath(`/admin/products/${input.id}/edit`)
}

export async function updateOrderStatus(formData: FormData) {
  await requireAdmin()

  const id = z.string().min(1).parse(formData.get("id"))
  const status = z.nativeEnum(OrderStatus).parse(formData.get("status"))

  await db.order.update({
    where: { id },
    data: { status },
  })

  revalidatePath("/admin/orders")
  revalidatePath(`/admin/orders/${id}`)
}
