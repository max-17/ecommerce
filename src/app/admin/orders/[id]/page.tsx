import type { Metadata } from "next"

import { updateOrderStatus } from "@/app/admin/actions"
import { OrderStatus } from "@/generated/prisma/enums"
import { SiteHeader } from "@/components/layout/site-header"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { getAdminOrder } from "@/lib/commerce"
import { formatOrderStatus, formatPrice } from "@/lib/format"
import { requireAdmin } from "@/lib/authz"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Заказ в админке",
  description: "Управление тестовым заказом.",
}

type AdminOrderPageProps = {
  params: Promise<{ id: string }>
}

export default async function AdminOrderPage({ params }: AdminOrderPageProps) {
  await requireAdmin()
  const { id } = await params
  const order = await getAdminOrder(id)

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-10">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight">Заказ {order.id.slice(0, 8)}</h1>
          <p className="text-muted-foreground">{order.customerEmail}</p>
        </div>
        <form action={updateOrderStatus} className="flex flex-wrap items-end gap-3">
          <input type="hidden" name="id" value={order.id} />
          <Select name="status" defaultValue={order.status}>
            <SelectTrigger className="w-56">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {Object.values(OrderStatus).map((status) => (
                  <SelectItem key={status} value={status}>
                    {formatOrderStatus(status)}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <Button type="submit">Обновить статус</Button>
        </form>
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
