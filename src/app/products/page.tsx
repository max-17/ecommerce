import type { Metadata } from "next"

import { SiteHeader } from "@/components/layout/site-header"
import { ProductFilterResults } from "@/components/products/product-filter-results"
import { ProductCard } from "@/components/products/product-card"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { getCatalogControls, getPublishedProducts } from "@/lib/commerce"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Товары",
  description: "Доступные товары, размеры, цвета и остатки.",
}

type ProductsPageProps = {
  searchParams: Promise<{
    category?: string
    collection?: string
    q?: string
  }>
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams
  const [{ categories, collections }, products] = await Promise.all([
    getCatalogControls(),
    getPublishedProducts({
      category: params.category,
      collection: params.collection,
      query: params.q,
    }),
  ])

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">Каталог</p>
          <h1 className="text-3xl font-semibold tracking-tight">Товары</h1>
          <p className="max-w-2xl text-muted-foreground">
            Смотрите товары с чистыми URL и остатками по вариантам.
          </p>
        </div>
        <ProductFilterResults
          categories={categories}
          collections={collections}
          activeCategory={params.category}
          activeCollection={params.collection}
          activeQuery={params.q}
        >
          {products.length ? (
            <div className="grid gap-5 md:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <Empty>
              <EmptyHeader>
                <EmptyTitle>Подходящих товаров нет</EmptyTitle>
                <EmptyDescription>Выберите другую категорию или добавьте товары в админке.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          )}
        </ProductFilterResults>
      </main>
    </>
  )
}
