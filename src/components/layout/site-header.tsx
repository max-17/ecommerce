"use client"

import { Suspense } from "react"
import { useEffect, useState } from "react"
import Link from "next/link"
import { MenuIcon, SearchIcon } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"

import { CartLink } from "@/components/cart/cart-link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"

function CatalogSearchForm({
  defaultQuery = "",
  mobile = false,
}: {
  defaultQuery?: string
  mobile?: boolean
}) {
  return (
    <form action="/products" className="w-full">
      <div className="relative">
        <SearchIcon
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          name="q"
          defaultValue={defaultQuery}
          placeholder="Поиск товаров"
          aria-label="Поиск товаров"
          className={mobile ? "h-9 pl-9" : "h-9 max-w-64 pl-9"}
        />
      </div>
    </form>
  )
}

function CatalogSearchInner({ mobile = false }: { mobile?: boolean }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const query = searchParams.get("q") ?? ""
  const [value, setValue] = useState(query)

  useEffect(() => {
    setValue(query)
  }, [query])

  return (
    <form
      action="/products"
      className="w-full"
      onSubmit={(event) => {
        event.preventDefault()

        const trimmed = value.trim()
        router.push(trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : "/products")
      }}
    >
      <div className="relative">
        <SearchIcon
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          name="q"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Поиск товаров"
          aria-label="Поиск товаров"
          className={mobile ? "h-9 pl-9" : "h-9 max-w-64 pl-9"}
        />
      </div>
    </form>
  )
}

function CatalogSearch({ mobile = false }: { mobile?: boolean }) {
  return (
    <Suspense fallback={<CatalogSearchForm mobile={mobile} />}>
      <CatalogSearchInner mobile={mobile} />
    </Suspense>
  )
}

function MobileMenuLinks({ onNavigate }: { onNavigate: (href: string) => void }) {
  const router = useRouter()

  return (
    <nav className="flex flex-col p-4">
      <Button
        variant="ghost"
        className="justify-start"
        onClick={() => {
          onNavigate("/products")
          router.push("/products")
        }}
      >
        Каталог
      </Button>
      <Button
        variant="ghost"
        className="justify-start"
        onClick={() => {
          onNavigate("/orders")
          router.push("/orders")
        }}
      >
        Заказы
      </Button>
      <Button
        variant="ghost"
        className="justify-start"
        onClick={() => {
          onNavigate("/admin")
          router.push("/admin")
        }}
      >
        Админ
      </Button>
    </nav>
  )
}

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="border-b bg-background">
      <div className="mx-auto w-full max-w-6xl px-3 md:px-6">
        <div className="flex h-16 items-center gap-2 md:hidden">
          <Sheet
            open={isMenuOpen}
            onOpenChange={setIsMenuOpen}
            disablePointerDismissal
          >
            <Button
              variant="ghost"
              size="default"
              className="size-9"
              aria-label="Открыть меню"
              onClick={() => setIsMenuOpen(true)}
            >
              <MenuIcon className="size-5" />
            </Button>
            <SheetContent side="left" className="w-[82%] max-w-xs p-0">
              <SheetHeader className="border-b pr-12">
                <SheetTitle>Магазин</SheetTitle>
                <SheetDescription>Переход по основным разделам магазина.</SheetDescription>
              </SheetHeader>
              <MobileMenuLinks onNavigate={() => setIsMenuOpen(false)} />
            </SheetContent>
          </Sheet>
          <div className="min-w-0 flex-1">
            <CatalogSearch mobile />
          </div>
          <div className="shrink-0">
            <CartLink compact />
          </div>
        </div>

        <div className="hidden h-16 items-center justify-between gap-4 md:flex">
          <Link href="/" className="shrink-0 text-sm font-semibold tracking-tight">
            Магазин
          </Link>
          <nav className="flex items-center gap-2">
            <Button nativeButton={false} render={<Link href="/products" />} variant="ghost">
              Каталог
            </Button>
            <Button nativeButton={false} render={<Link href="/orders" />} variant="ghost">
              Заказы
            </Button>
            <Button nativeButton={false} render={<Link href="/admin" />} variant="ghost">
              Админ
            </Button>
          </nav>
          <div className="flex items-center gap-2">
            <CatalogSearch />
            <CartLink />
          </div>
        </div>
      </div>
    </header>
  )
}
