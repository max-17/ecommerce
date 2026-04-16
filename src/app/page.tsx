import type { Metadata } from "next"
import Link from "next/link"

import { SiteHeader } from "@/components/layout/site-header"
import { ProductCard } from "@/components/products/product-card"
import { Button } from "@/components/ui/button"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { getFeaturedProducts } from "@/lib/commerce"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Магазин одежды",
  description: "Быстрая витрина одежды с подборками и тестовым оформлением заказа.",
}

export default async function Home() {
  const products = await getFeaturedProducts()

  return (
    <>
      <SiteHeader />
      <main className="flex flex-col gap-16">
        <section className="mx-auto flex min-h-[70svh] w-full max-w-6xl flex-col justify-center gap-8 px-6 py-20">
          <div className="flex max-w-3xl flex-col gap-5">
            <p className="text-sm font-medium text-muted-foreground">Первая версия магазина одежды</p>
            <h1 className="text-4xl font-semibold tracking-tight text-balance md:text-6xl">
              Новые вещи сезона в быстрой витрине.
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Выбирайте вещи в каталоге, добавляйте нужные варианты в корзину и оформляйте
              тестовый заказ для обработки.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button nativeButton={false} render={<Link href="/products" />}>
              Смотреть каталог
            </Button>
            <Button nativeButton={false} render={<Link href="/admin" />} variant="outline">
              Управлять каталогом
            </Button>
          </div>
        </section>
        <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 pb-20">
          <div className="flex items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-semibold tracking-tight">Новые товары</h2>
              <p className="text-muted-foreground">Товары отрисованы на сервере из Prisma.</p>
            </div>
            <Button nativeButton={false} render={<Link href="/products" />} variant="outline">
              Смотреть все
            </Button>
          </div>
          {products.length ? (
            <div className="grid gap-5 md:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <Empty>
              <EmptyHeader>
                <EmptyTitle>Товаров пока нет</EmptyTitle>
                <EmptyDescription>Добавьте товары в админке после подключения Neon.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          )}
        </section>
      </main>
    </>
  )
}
