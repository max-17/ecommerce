import type { Metadata } from "next"

import { CartContent } from "@/components/cart/cart-content"
import { SiteHeader } from "@/components/layout/site-header"

export const metadata: Metadata = {
  title: "Корзина",
  description: "Проверьте товары перед тестовым оформлением заказа.",
}

export default function CartPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-3 py-6 md:px-6 md:py-10">
        <div className="flex flex-col gap-2 px-1 md:px-0">
          <h1 className="text-3xl font-semibold tracking-tight">Корзина</h1>
          <p className="text-muted-foreground">Проверьте выбранные варианты перед оформлением.</p>
        </div>
        <CartContent />
      </main>
    </>
  )
}
