"use client"

import Image from "next/image"
import { ImageOffIcon } from "lucide-react"
import { useState } from "react"

import { cn } from "@/lib/utils"

type ProductImageProps = {
  alt: string
  className?: string
  priority?: boolean
  sizes: string
  src?: string | null
}

export function ProductImage({ alt, className, priority, sizes, src }: ProductImageProps) {
  const [hasError, setHasError] = useState(false)

  if (!src || hasError) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-sm text-muted-foreground">
        <ImageOffIcon aria-hidden="true" className="size-8 stroke-1" />
        <span>{alt || "Изображение товара недоступно"}</span>
      </div>
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={cn("object-cover", className)}
      onError={() => setHasError(true)}
    />
  )
}
