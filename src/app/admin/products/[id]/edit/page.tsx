import type { Metadata } from "next"

import { ProductForm } from "@/components/admin/product-form"
import { SiteHeader } from "@/components/layout/site-header"
import { getAdminProduct } from "@/lib/commerce"
import { requireAdmin } from "@/lib/authz"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Редактирование товара",
  description: "Редактирование товара каталога.",
}

type EditProductPageProps = {
  params: Promise<{ id: string }>
}

export default async function EditProductPage({ params }: EditProductPageProps) {
  await requireAdmin()
  const { id } = await params
  const product = await getAdminProduct(id)

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight">Редактирование товара</h1>
          <p className="text-muted-foreground">{product.name}</p>
        </div>
        <ProductForm product={product} />
      </main>
    </>
  )
}
