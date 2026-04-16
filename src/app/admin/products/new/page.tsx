import type { Metadata } from "next"

import { ProductForm } from "@/components/admin/product-form"
import { SiteHeader } from "@/components/layout/site-header"
import { requireAdmin } from "@/lib/authz"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Новый товар",
  description: "Создание товара каталога.",
}

export default async function NewProductPage() {
  await requireAdmin()

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight">Новый товар</h1>
          <p className="text-muted-foreground">Добавьте товар с вариантами и изображениями.</p>
        </div>
        <ProductForm />
      </main>
    </>
  )
}
