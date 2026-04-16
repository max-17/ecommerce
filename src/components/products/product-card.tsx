import Link from "next/link"

import { ProductImage } from "@/components/products/product-image"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { formatPrice } from "@/lib/format"

type ProductCardProps = {
  product: {
    name: string
    slug: string
    priceCents: number
    category: {
      name: string
    }
    images: {
      url: string
      alt: string
    }[]
    variants: {
      stock: number
    }[]
  }
}

export function ProductCard({ product }: ProductCardProps) {
  const image = product.images[0]
  const totalStock = product.variants.reduce((sum, variant) => sum + variant.stock, 0)

  return (
    <Link href={`/products/${product.slug}`} className="group">
      <Card className="overflow-hidden py-0">
        <div className="relative aspect-[4/5] bg-muted">
          {image ? (
            <ProductImage
              src={image.url}
              alt={image.alt}
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="transition-transform group-hover:scale-105"
            />
          ) : null}
        </div>
        <CardContent className="flex flex-col gap-2 p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <h2 className="font-medium leading-none">{product.name}</h2>
              <p className="text-sm text-muted-foreground">{product.category.name}</p>
            </div>
            <p className="text-sm font-medium">{formatPrice(product.priceCents)}</p>
          </div>
          <Badge variant={totalStock > 0 ? "secondary" : "outline"}>
            {totalStock > 0 ? `${totalStock} в наличии` : "Нет в наличии"}
          </Badge>
        </CardContent>
      </Card>
    </Link>
  )
}
