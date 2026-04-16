"use client"

import Link from "next/link"
import { ShoppingBagIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useCart } from "@/components/cart/cart-store"

type CartLinkProps = {
  compact?: boolean
}

export function CartLink({ compact = false }: CartLinkProps) {
  const cart = useCart()

  if (compact) {
    return (
      <Button
        nativeButton={false}
        render={<Link href="/cart" />}
        variant="outline"
        size="default"
        className="size-9"
        aria-label={cart.count > 0 ? `Корзина, ${cart.count} товаров` : "Корзина"}
      >
        <ShoppingBagIcon className="size-5" />
      </Button>
    )
  }

  return (
    <Button nativeButton={false} render={<Link href="/cart" />} variant="outline">
      Корзина {cart.count > 0 ? `(${cart.count})` : ""}
    </Button>
  )
}
