import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ClearCartAction } from "@/components/cart/clear-cart-action"
import { SiteHeader } from "@/components/layout/site-header"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { getUserOrder } from "@/lib/commerce"
import { formatOrderStatus, formatPaymentStatus, formatPrice } from "@/lib/format"
import { requireUser } from "@/lib/authz"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Заказ",
  description: "Детали тестового заказа.",
}

type OrderPageProps = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ placed?: string }>
}

export default async function OrderPage({ params, searchParams }: OrderPageProps) {
  const [{ id }, query, session] = await Promise.all([params, searchParams, requireUser()])

  if (!id) {
    notFound()
  }

  const order = await getUserOrder(id, session.user.id)

  return (
    <>
      {query.placed ? <ClearCartAction /> : null}
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-10">
        <div className="flex flex-col gap-3">
          <Badge variant="secondary">{formatPaymentStatus(order.paymentStatus)}</Badge>
          <h1 className="text-3xl font-semibold tracking-tight">Заказ {order.id.slice(0, 8)}</h1>
          <p className="text-muted-foreground">{formatOrderStatus(order.status)}</p>
        </div>
        <section className="flex flex-col gap-4">
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between gap-4">
              <div>
                <p className="font-medium">{item.productNameSnapshot}</p>
                <p className="text-sm text-muted-foreground">
                  {item.variantLabelSnapshot} × {item.quantity}
                </p>
              </div>
              <p>{formatPrice(item.unitPriceCents * item.quantity)}</p>
            </div>
          ))}
        </section>
        <Separator />
        <div className="flex justify-between font-medium">
          <span>Итого</span>
          <span>{formatPrice(order.totalCents)}</span>
        </div>
      </main>
    </>
  )
}
