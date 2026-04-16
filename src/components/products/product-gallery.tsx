"use client"

import { useEffect, useState } from "react"

import { ProductImage } from "@/components/products/product-image"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

type ProductGalleryProps = {
  images: {
    id: string
    url: string
    alt: string
  }[]
}

export function ProductGallery({ images }: ProductGalleryProps) {
  const [api, setApi] = useState<CarouselApi>()
  const [selectedIndex, setSelectedIndex] = useState(0)

  useEffect(() => {
    if (!api) {
      return
    }

    function syncSelectedIndex() {
      setSelectedIndex(api?.selectedScrollSnap() ?? 0)
    }

    syncSelectedIndex()
    api.on("select", syncSelectedIndex)
    api.on("reInit", syncSelectedIndex)

    return () => {
      api.off("select", syncSelectedIndex)
      api.off("reInit", syncSelectedIndex)
    }
  }, [api])

  if (!images.length) {
    return <div className="aspect-[4/5] bg-muted" aria-label="Изображение товара недоступно" />
  }

  return (
    <div className="flex flex-col gap-3">
      <Carousel setApi={setApi} opts={{ loop: images.length > 1 }}>
        <CarouselContent className="ml-0">
          {images.map((image, index) => (
            <CarouselItem key={image.id} className="pl-0">
              <div className="relative aspect-[4/5] bg-muted">
                <ProductImage
                  src={image.url}
                  alt={image.alt}
                  priority={index === 0}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {images.length > 1 ? (
          <>
            <CarouselPrevious className="left-3" />
            <CarouselNext className="right-3" />
          </>
        ) : null}
        {images.length > 1 ? (
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {images.map((image, index) => (
              <button
                key={image.id}
                aria-label={`Показать изображение ${index + 1}`}
                className="size-1.5 rounded-full bg-background data-[active=true]:bg-primary"
                data-active={index === selectedIndex}
                onClick={() => api?.scrollTo(index)}
                type="button"
              />
            ))}
          </div>
        ) : null}
      </Carousel>
      {images.length > 1 ? (
        <div className="grid grid-cols-5 gap-2">
          {images.map((image, index) => (
            <Button
              key={image.id}
              aria-label={`Показать ${image.alt}`}
              className="h-auto overflow-hidden p-0"
              variant={selectedIndex === index ? "outline" : "ghost"}
              onClick={() => api?.scrollTo(index)}
            >
              <span className="relative block aspect-square w-full bg-muted">
                <ProductImage src={image.url} alt={image.alt} sizes="80px" />
              </span>
            </Button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
