"use client"

import { useEffect } from "react"

export function ClearCartAction() {
  useEffect(() => {
    window.localStorage.setItem("ecommerce-cart-v1", "[]")
    window.dispatchEvent(new Event("ecommerce-cart-change"))
  }, [])

  return null
}
