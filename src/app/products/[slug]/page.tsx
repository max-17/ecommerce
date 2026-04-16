import type { Metadata } from "next"

import { AddToCart } from "@/components/cart/add-to-cart"
import { SiteHeader } from "@/components/layout/site-header"
import { ProductGallery } from "@/components/products/product-gallery"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { getProductBySlug } from "@/lib/commerce"
import { formatPrice } from "@/lib/format"

export const dynamic = "force-dynamic"

type ProductPageProps = {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: product.images[0]?.url ? [product.images[0].url] : undefined,
    },
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = await getProductBySlug(slug)

  return (
    <>
      <SiteHeader />
      <main className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-10 md:grid-cols-2">
        <ProductGallery images={product.images} />
        <section className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">{product.category.name}</Badge>
              {product.collection ? <Badge variant="outline">{product.collection.name}</Badge> : null}
            </div>
            <h1 className="text-3xl font-semibold tracking-tight">{product.name}</h1>
            <p className="text-xl font-medium">{formatPrice(product.priceCents)}</p>
            <p className="text-muted-foreground">{product.description}</p>
          </div>
          <Separator />
          <AddToCart product={product} />
        </section>
      </main>
    </>
  )
}
