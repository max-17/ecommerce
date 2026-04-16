import type { Metadata } from "next"
import Link from "next/link"

import { SiteHeader } from "@/components/layout/site-header"
import { Button } from "@/components/ui/button"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { getUserOrders } from "@/lib/commerce"
import { formatDate, formatOrderStatus, formatPrice } from "@/lib/format"
import { requireUser } from "@/lib/authz"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Заказы",
  description: "Просмотр тестовых заказов.",
}

export default async function OrdersPage() {
  const session = await requireUser()
  const orders = await getUserOrders(session.user.id)

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight">Заказы</h1>
          <p className="text-muted-foreground">Ваши сохраненные тестовые заказы.</p>
        </div>
        {orders.length ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Заказ</TableHead>
                <TableHead>Статус</TableHead>
                <TableHead>Создан</TableHead>
                <TableHead>Итого</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>{order.id.slice(0, 8)}</TableCell>
                  <TableCell>{formatOrderStatus(order.status)}</TableCell>
                  <TableCell>{formatDate(order.createdAt)}</TableCell>
                  <TableCell>{formatPrice(order.totalCents)}</TableCell>
                  <TableCell className="text-right">
                    <Button nativeButton={false} render={<Link href={`/orders/${order.id}`} />} variant="outline">
                      Открыть
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <Empty>
            <EmptyHeader>
              <EmptyTitle>Заказов пока нет</EmptyTitle>
              <EmptyDescription>Создайте тестовый заказ из витрины.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </main>
    </>
  )
}
