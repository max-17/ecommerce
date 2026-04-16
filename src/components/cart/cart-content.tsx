"use client"

import Image from "next/image"
import Link from "next/link"
import { Trash2Icon } from "lucide-react"

import { useCart } from "@/components/cart/cart-store"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Separator } from "@/components/ui/separator"
import { formatPrice } from "@/lib/format"

export function CartContent() {
  const cart = useCart()

  if (!cart.items.length) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyTitle>Корзина пуста</EmptyTitle>
          <EmptyDescription>Добавьте товар из каталога, чтобы перейти к оформлению.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button nativeButton={false} render={<Link href="/products" />}>
            Смотреть каталог
          </Button>
        </EmptyContent>
      </Empty>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_280px]">
      <div className="flex flex-col">
        {cart.items.map((item, index) => (
          <div key={item.variantId}>
            {index > 0 ? <Separator /> : null}
            <div className="grid grid-cols-[72px_1fr] gap-3 py-3 md:grid-cols-[88px_1fr]">
              <div className="relative aspect-square self-start bg-muted md:aspect-[4/5]">
                {item.image ? (
                  <Image src={item.image} alt="" fill sizes="88px" className="object-cover" />
                ) : null}
              </div>
              <div className="flex min-w-0 flex-col gap-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 flex-col gap-1">
                    <Link href={`/products/${item.slug}`} className="truncate text-sm font-medium leading-none">
                      {item.name}
                    </Link>
                    <p className="text-sm text-muted-foreground">{item.variantLabel}</p>
                  </div>
                  <p className="shrink-0 text-sm font-medium">{formatPrice(item.priceCents)}</p>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="flex items-center gap-1 rounded-lg bg-muted p-1"
                    aria-label={`Количество для ${item.name}`}
                  >
                    <Button
                      aria-label={`Уменьшить количество для ${item.name}`}
                      className="bg-background hover:bg-background active:bg-background disabled:bg-background"
                      size="icon-sm"
                      variant="ghost"
                      disabled={item.quantity <= 1}
                      onClick={() => cart.updateQuantity(item.variantId, item.quantity - 1)}
                    >
                      -
                    </Button>
                    <span className="min-w-6 text-center text-sm font-medium">{item.quantity}</span>
                    <Button
                      aria-label={`Увеличить количество для ${item.name}`}
                      className="bg-background hover:bg-background active:bg-background disabled:bg-background"
                      size="icon-sm"
                      variant="ghost"
                      disabled={item.quantity >= item.stock}
                      onClick={() => cart.updateQuantity(item.variantId, item.quantity + 1)}
                    >
                      +
                    </Button>
                  </div>
                  <Button
                    aria-label={`Удалить ${item.name}`}
                    size="icon-sm"
                    variant="destructive"
                    onClick={() => cart.removeItem(item.variantId)}
                  >
                    <Trash2Icon data-icon="inline-start" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <aside className="flex h-fit flex-col gap-3 py-2">
        <h2 className="font-medium">Итого</h2>
        <Separator />
        <div className="flex justify-between text-sm">
          <span>Сумма</span>
          <span>{formatPrice(cart.subtotalCents)}</span>
        </div>
        <Button nativeButton={false} render={<Link href="/checkout" />}>
          Оформить заказ
        </Button>
      </aside>
    </div>
  )
}
