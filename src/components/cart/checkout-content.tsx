"use client"

import Link from "next/link"

import { createMockOrder } from "@/app/actions/checkout"
import { useCart } from "@/components/cart/cart-store"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { formatPrice } from "@/lib/format"

type CheckoutContentProps = {
  defaultName?: string | null
  defaultEmail?: string | null
}

export function CheckoutContent({ defaultName, defaultEmail }: CheckoutContentProps) {
  const cart = useCart()

  if (!cart.items.length) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyTitle>Нет товаров для оформления</EmptyTitle>
          <EmptyDescription>Добавьте товары в корзину перед созданием тестового заказа.</EmptyDescription>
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
    <form action={createMockOrder} className="grid gap-10 md:grid-cols-[1fr_320px]">
      <input
        type="hidden"
        name="items"
        value={JSON.stringify(
          cart.items.map((item) => ({
            productId: item.productId,
            variantId: item.variantId,
            quantity: item.quantity,
          }))
        )}
      />
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="customerName">Имя</FieldLabel>
          <Input id="customerName" name="customerName" defaultValue={defaultName ?? ""} required />
        </Field>
        <Field>
          <FieldLabel htmlFor="customerEmail">Эл. почта</FieldLabel>
          <Input
            id="customerEmail"
            name="customerEmail"
            type="email"
            defaultValue={defaultEmail ?? ""}
            required
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="line1">Адрес, строка 1</FieldLabel>
          <Input id="line1" name="line1" required />
        </Field>
        <Field>
          <FieldLabel htmlFor="line2">Адрес, строка 2</FieldLabel>
          <Input id="line2" name="line2" />
        </Field>
        <div className="grid gap-4 md:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="city">Город</FieldLabel>
            <Input id="city" name="city" required />
          </Field>
          <Field>
            <FieldLabel htmlFor="region">Регион</FieldLabel>
            <Input id="region" name="region" required />
          </Field>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="postalCode">Почтовый индекс</FieldLabel>
            <Input id="postalCode" name="postalCode" required />
          </Field>
          <Field>
            <FieldLabel htmlFor="country">Страна</FieldLabel>
            <Input id="country" name="country" defaultValue="США" required />
          </Field>
        </div>
      </FieldGroup>
      <aside className="flex h-fit flex-col gap-4 border p-4">
        <h2 className="font-medium">Тестовое оформление</h2>
        <Separator />
        <div className="flex justify-between text-sm">
          <span>Сумма</span>
          <span>{formatPrice(cart.subtotalCents)}</span>
        </div>
        <p className="text-sm text-muted-foreground">
          Будет создан тестовый заказ для обработки в админке. Оплата не списывается.
        </p>
        <Button type="submit">Создать тестовый заказ</Button>
      </aside>
    </form>
  )
}
