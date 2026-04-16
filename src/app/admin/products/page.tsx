import type { Metadata } from "next"
import Link from "next/link"

import { SiteHeader } from "@/components/layout/site-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { getAdminProducts } from "@/lib/commerce"
import { formatPrice } from "@/lib/format"
import { requireAdmin } from "@/lib/authz"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Товары в админке",
  description: "Управление товарами.",
}

export default async function AdminProductsPage() {
  await requireAdmin()
  const products = await getAdminProducts()

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">
        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-semibold tracking-tight">Товары</h1>
            <p className="text-muted-foreground">Создавайте и редактируйте позиции каталога.</p>
          </div>
          <Button nativeButton={false} render={<Link href="/admin/products/new" />}>
            Новый товар
          </Button>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Название</TableHead>
              <TableHead>Категория</TableHead>
              <TableHead>Статус</TableHead>
              <TableHead>Цена</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell>{product.name}</TableCell>
                <TableCell>{product.category.name}</TableCell>
                <TableCell>
                  <Badge variant={product.isPublished ? "secondary" : "outline"}>
                    {product.isPublished ? "Опубликован" : "Черновик"}
                  </Badge>
                </TableCell>
                <TableCell>{formatPrice(product.priceCents)}</TableCell>
                <TableCell className="text-right">
                  <Button
                    nativeButton={false}
                    render={<Link href={`/admin/products/${product.id}/edit`} />}
                    variant="outline"
                  >
                    Редактировать
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </main>
    </>
  )
}
