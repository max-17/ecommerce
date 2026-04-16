"use client"

import { useMemo, useState } from "react"
import { toast } from "sonner"

import { useCart } from "@/components/cart/cart-store"
import { Button } from "@/components/ui/button"
import { FieldGroup, FieldLegend, FieldSet } from "@/components/ui/field"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

type AddToCartProps = {
  product: {
    id: string
    name: string
    slug: string
    priceCents: number
    images: {
      url: string
    }[]
    variants: {
      id: string
      color: string
      size: string
      stock: number
    }[]
  }
}

export function AddToCart({ product }: AddToCartProps) {
  const availableVariants = useMemo(
    () => product.variants.filter((variant) => variant.stock > 0),
    [product.variants]
  )
  const [selectedColor, setSelectedColor] = useState(availableVariants[0]?.color ?? "")
  const [selectedSize, setSelectedSize] = useState(availableVariants[0]?.size ?? "")
  const cart = useCart()

  const colors = useMemo(
    () => Array.from(new Set(product.variants.map((entry) => entry.color))),
    [product.variants]
  )
  const sizes = useMemo(
    () => Array.from(new Set(product.variants.map((entry) => entry.size))),
    [product.variants]
  )
  const selectedColorHasStock = availableVariants.some(
    (entry) => entry.color === selectedColor
  )
  const activeColor = selectedColorHasStock ? selectedColor : availableVariants[0]?.color ?? ""
  const activeColorVariants = availableVariants.filter((entry) => entry.color === activeColor)
  const selectedSizeHasStock = activeColorVariants.some(
    (entry) => entry.size === selectedSize
  )
  const activeSize = selectedSizeHasStock ? selectedSize : activeColorVariants[0]?.size ?? ""
  const variant = useMemo(
    () =>
      product.variants.find(
        (entry) => entry.color === activeColor && entry.size === activeSize
      ),
    [product.variants, activeColor, activeSize]
  )

  function colorHasStock(color: string) {
    return product.variants.some((entry) => entry.color === color && entry.stock > 0)
  }

  function sizeHasStock(size: string) {
    return product.variants.some(
      (entry) => entry.color === activeColor && entry.size === size && entry.stock > 0
    )
  }

  return (
    <div className="flex max-w-sm flex-col gap-4">
      <p className="text-sm text-muted-foreground">
        {variant?.stock ? `Осталось: ${variant.stock}` : "Выберите доступный цвет и размер."}
      </p>
      <FieldGroup>
        <FieldSet>
          <FieldLegend variant="label">Цвет</FieldLegend>
          <ToggleGroup
            value={activeColor ? [activeColor] : []}
            onValueChange={(value) => {
              const nextColor = value[0]

              if (nextColor) {
                const nextColorVariants = availableVariants.filter(
                  (entry) => entry.color === nextColor
                )
                const nextSize = nextColorVariants.some(
                  (entry) => entry.size === activeSize
                )
                  ? activeSize
                  : nextColorVariants[0]?.size ?? ""

                setSelectedColor(nextColor)
                setSelectedSize(nextSize)
              }
            }}
            variant="outline"
            spacing={2}
            className="flex-wrap"
            disabled={!availableVariants.length}
          >
            {colors.map((color) => (
              <ToggleGroupItem key={color} value={color} disabled={!colorHasStock(color)}>
                {color}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </FieldSet>
        <FieldSet>
          <FieldLegend variant="label">Размер</FieldLegend>
          <ToggleGroup
            value={activeSize ? [activeSize] : []}
            onValueChange={(value) => {
              if (value[0]) {
                setSelectedSize(value[0])
              }
            }}
            variant="outline"
            spacing={2}
            className="flex-wrap"
            disabled={!activeColor || !availableVariants.length}
          >
            {sizes.map((size) => (
              <ToggleGroupItem key={size} value={size} disabled={!sizeHasStock(size)}>
                {size}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </FieldSet>
      </FieldGroup>
      <Button
        disabled={!variant || variant.stock < 1}
        onClick={() => {
          if (!variant) {
            return
          }

          cart.addItem({
            productId: product.id,
            variantId: variant.id,
            name: product.name,
            slug: product.slug,
            image: product.images[0]?.url,
            priceCents: product.priceCents,
            variantLabel: `${variant.color} / ${variant.size}`,
            quantity: 1,
            stock: variant.stock,
          })
          toast.success("Добавлено в корзину")
        }}
      >
        Добавить в корзину
      </Button>
    </div>
  )
}
