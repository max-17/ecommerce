"use client"

import { useMemo, useSyncExternalStore } from "react"

export type CartItem = {
  productId: string
  variantId: string
  name: string
  slug: string
  image?: string
  priceCents: number
  variantLabel: string
  quantity: number
  stock: number
}

const cartKey = "ecommerce-cart-v1"
const cartEventName = "ecommerce-cart-change"

function readCart(): CartItem[] {
  if (typeof window === "undefined") {
    return []
  }

  const rawValue = window.localStorage.getItem(cartKey)
  if (!rawValue) {
    return []
  }

  try {
    return JSON.parse(rawValue) as CartItem[]
  } catch {
    return []
  }
}

function writeCart(items: CartItem[]) {
  window.localStorage.setItem(cartKey, JSON.stringify(items))
  window.dispatchEvent(new Event(cartEventName))
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener(cartEventName, onStoreChange)
  window.addEventListener("storage", onStoreChange)

  return () => {
    window.removeEventListener(cartEventName, onStoreChange)
    window.removeEventListener("storage", onStoreChange)
  }
}

function getSnapshot() {
  return window.localStorage.getItem(cartKey) ?? "[]"
}

function getServerSnapshot() {
  return "[]"
}

export function useCart() {
  const cartSnapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const items = useMemo(() => {
    try {
      return JSON.parse(cartSnapshot) as CartItem[]
    } catch {
      return []
    }
  }, [cartSnapshot])

  const subtotalCents = useMemo(
    () => items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0),
    [items]
  )

  return {
    items,
    subtotalCents,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    addItem(item: CartItem) {
      const current = readCart()
      const existing = current.find((entry) => entry.variantId === item.variantId)
      const nextItems = existing
        ? current.map((entry) =>
            entry.variantId === item.variantId
              ? {
                  ...entry,
                  quantity: Math.min(entry.quantity + item.quantity, item.stock),
                }
              : entry
          )
        : [...current, item]

      writeCart(nextItems)
    },
    updateQuantity(variantId: string, quantity: number) {
      const nextItems = readCart()
        .map((item) =>
          item.variantId === variantId
            ? {
                ...item,
                quantity: Math.min(Math.max(quantity, 1), item.stock),
              }
            : item
        )
        .filter((item) => item.quantity > 0)

      writeCart(nextItems)
    },
    removeItem(variantId: string) {
      writeCart(readCart().filter((item) => item.variantId !== variantId))
    },
    clearCart() {
      writeCart([])
    },
  }
}
