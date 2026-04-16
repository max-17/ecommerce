"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"

import { auth } from "@/auth"
import { db } from "@/lib/db"

const checkoutItemSchema = z.object({
  productId: z.string().min(1),
  variantId: z.string().min(1),
  quantity: z.coerce.number().int().min(1).max(20),
})

const checkoutSchema = z.object({
  customerName: z.string().min(2),
  customerEmail: z.string().email(),
  line1: z.string().min(3),
  line2: z.string().optional(),
  city: z.string().min(2),
  region: z.string().min(2),
  postalCode: z.string().min(2),
  country: z.string().min(2),
  items: z.array(checkoutItemSchema).min(1),
})

export async function createMockOrder(formData: FormData) {
  const session = await auth()

  if (!session?.user?.id) {
    redirect("/sign-in")
  }

  const itemsValue = formData.get("items")
  const parsedItems =
    typeof itemsValue === "string" ? JSON.parse(itemsValue) : undefined

  const input = checkoutSchema.parse({
    customerName: formData.get("customerName"),
    customerEmail: formData.get("customerEmail"),
    line1: formData.get("line1"),
    line2: formData.get("line2") || undefined,
    city: formData.get("city"),
    region: formData.get("region"),
    postalCode: formData.get("postalCode"),
    country: formData.get("country"),
    items: parsedItems,
  })

  const variants = await db.productVariant.findMany({
    where: {
      id: {
        in: input.items.map((item) => item.variantId),
      },
    },
    include: {
      product: {
        include: {
          images: {
            orderBy: {
              sortOrder: "asc",
            },
            take: 1,
          },
        },
      },
    },
  })

  if (variants.length !== input.items.length) {
    throw new Error("Один или несколько товаров из корзины больше недоступны.")
  }

  const lineItems = input.items.map((item) => {
    const variant = variants.find((entry) => entry.id === item.variantId)

    if (!variant || !variant.product.isPublished) {
      throw new Error("Один или несколько товаров из корзины больше недоступны.")
    }

    if (variant.stock < item.quantity) {
      throw new Error(`Недостаточно остатков для товара ${variant.product.name}.`)
    }

    return {
      item,
      variant,
    }
  })

  const subtotalCents = lineItems.reduce(
    (total, line) => total + line.variant.product.priceCents * line.item.quantity,
    0
  )

  const order = await db.$transaction(async (tx) => {
    for (const line of lineItems) {
      await tx.productVariant.update({
        where: { id: line.variant.id },
        data: {
          stock: {
            decrement: line.item.quantity,
          },
        },
      })
    }

    return tx.order.create({
      data: {
        userId: session.user.id,
        customerName: input.customerName,
        customerEmail: input.customerEmail,
        subtotalCents,
        totalCents: subtotalCents,
        items: {
          create: lineItems.map((line) => ({
            productId: line.variant.product.id,
            productVariantId: line.variant.id,
            quantity: line.item.quantity,
            unitPriceCents: line.variant.product.priceCents,
            productNameSnapshot: line.variant.product.name,
            productImageSnapshot: line.variant.product.images[0]?.url,
            variantLabelSnapshot: `${line.variant.color} / ${line.variant.size}`,
          })),
        },
        shippingAddress: {
          create: {
            line1: input.line1,
            line2: input.line2,
            city: input.city,
            region: input.region,
            postalCode: input.postalCode,
            country: input.country,
          },
        },
      },
    })
  })

  revalidatePath("/orders")
  revalidatePath("/admin/orders")
  redirect(`/orders/${order.id}?placed=1`)
}
