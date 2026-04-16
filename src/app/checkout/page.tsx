import type { Metadata } from "next"

import { CheckoutContent } from "@/components/cart/checkout-content"
import { SiteHeader } from "@/components/layout/site-header"
import { requireUser } from "@/lib/authz"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Оформление",
  description: "Создайте тестовый заказ для обработки в админке.",
}

export default async function CheckoutPage() {
  const session = await requireUser()

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight">Оформление</h1>
          <p className="text-muted-foreground">В этой версии оплата не списывается.</p>
        </div>
        <CheckoutContent defaultName={session.user.name} defaultEmail={session.user.email} />
      </main>
    </>
  )
}
