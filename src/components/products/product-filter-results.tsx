"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useMemo, useState, useTransition } from "react"

import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"

type FilterOption = {
  id: string
  name: string
  slug: string
}

type ProductFilterResultsProps = {
  categories: FilterOption[]
  collections: FilterOption[]
  activeCategory?: string
  activeCollection?: string
  activeQuery?: string
  children: React.ReactNode
}

function getFilterState(href: string) {
  const [, query = ""] = href.split("?")
  const params = new URLSearchParams(query)

  return {
    category: params.get("category") ?? undefined,
    collection: params.get("collection") ?? undefined,
    query: params.get("q") ?? undefined,
  }
}

function ProductGridPendingSkeleton() {
  return (
    <div className="grid gap-5 md:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="overflow-hidden rounded-lg border">
          <Skeleton className="aspect-[4/5] rounded-none" />
          <div className="flex flex-col gap-3 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
              <Skeleton className="h-4 w-14" />
            </div>
            <Skeleton className="h-6 w-24" />
          </div>
        </div>
      ))}
    </div>
  )
}

export function ProductFilterResults({
  categories,
  collections,
  activeCategory,
  activeCollection,
  activeQuery,
  children,
}: ProductFilterResultsProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()
  const [pendingHref, setPendingHref] = useState<string | null>(null)

  const optimisticState = useMemo(() => {
    if (isPending && pendingHref) {
      return getFilterState(pendingHref)
    }

    return {
      category: activeCategory,
      collection: activeCollection,
      query: activeQuery,
    }
  }, [activeCategory, activeCollection, activeQuery, isPending, pendingHref])

  const hasActiveFilter = Boolean(
    optimisticState.category || optimisticState.collection || optimisticState.query
  )

  function navigate(href: string) {
    if (href === `${pathname}${searchParams.size ? `?${searchParams.toString()}` : ""}`) {
      return
    }

    setPendingHref(href)
    startTransition(() => {
      router.push(href)
    })
  }

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant={hasActiveFilter ? "ghost" : "outline"}
          disabled={isPending}
          onClick={() => navigate("/products")}
        >
          Все
        </Button>
        {categories.map((category) => (
          <Button
            key={category.id}
            type="button"
            variant={optimisticState.category === category.slug ? "outline" : "ghost"}
            disabled={isPending}
            onClick={() => navigate(`/products?category=${category.slug}`)}
          >
            {category.name}
          </Button>
        ))}
        {collections.map((collection) => (
          <Button
            key={collection.id}
            type="button"
            variant={optimisticState.collection === collection.slug ? "outline" : "ghost"}
            disabled={isPending}
            onClick={() => navigate(`/products?collection=${collection.slug}`)}
          >
            {collection.name}
          </Button>
        ))}
      </div>
      {isPending ? <ProductGridPendingSkeleton /> : children}
    </>
  )
}
