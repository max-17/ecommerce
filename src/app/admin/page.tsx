import type { Metadata } from "next"
import Link from "next/link"

import { SiteHeader } from "@/components/layout/site-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getAdminOrders, getAdminProducts } from "@/lib/commerce"
import { requireAdmin } from "@/lib/authz"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Админка",
  description: "Управление товарами и тестовыми заказами.",
}

export default async function AdminPage() {
  await requireAdmin()
  const [products, orders] = await Promise.all([getAdminProducts(), getAdminOrders()])

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight">Админка</h1>
          <p className="text-muted-foreground">Управляйте каталогом и тестовыми заказами.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Товары</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <p className="text-3xl font-semibold">{products.length}</p>
              <Button nativeButton={false} render={<Link href="/admin/products" />}>
                Управлять товарами
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Заказы</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <p className="text-3xl font-semibold">{orders.length}</p>
              <Button nativeButton={false} render={<Link href="/admin/orders" />}>
                Управлять заказами
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  )
}
