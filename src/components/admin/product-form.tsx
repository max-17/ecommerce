"use client"

import { useState } from "react"
import { toast } from "sonner"

import { createProduct, updateProduct } from "@/app/admin/actions"
import { UploadButton } from "@/components/uploadthing/upload-button"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { formatPrice } from "@/lib/format"

type ProductFormProps = {
  product?: {
    id: string
    name: string
    slug: string
    description: string
    priceCents: number
    isPublished: boolean
    category: {
      name: string
      slug: string
    }
    collection: {
      name: string
      slug: string
    } | null
    images: {
      url: string
    }[]
    variants: {
      sku: string
      size: string
      color: string
      stock: number
    }[]
  }
}

function variantLines(product: ProductFormProps["product"]) {
  return (
    product?.variants.map((variant) => `${variant.sku}, ${variant.size}, ${variant.color}, ${variant.stock}`).join("\n") ??
    "SKU-001, M, Черный, 10"
  )
}

export function ProductForm({ product }: ProductFormProps) {
  const [imageUrls, setImageUrls] = useState(
    product?.images.map((image) => image.url).join("\n") ?? ""
  )

  return (
    <form action={product ? updateProduct : createProduct} className="flex max-w-3xl flex-col gap-8">
      {product ? <input type="hidden" name="id" value={product.id} /> : null}
      <FieldGroup>
        <div className="grid gap-4 md:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="name">Название</FieldLabel>
            <Input id="name" name="name" defaultValue={product?.name} required />
          </Field>
          <Field>
            <FieldLabel htmlFor="slug">URL-часть</FieldLabel>
            <Input id="slug" name="slug" defaultValue={product?.slug} />
          </Field>
        </div>
        <Field>
          <FieldLabel htmlFor="description">Описание</FieldLabel>
          <Textarea id="description" name="description" defaultValue={product?.description} required />
        </Field>
        <div className="grid gap-4 md:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="priceCents">Цена в сумах</FieldLabel>
            <Input
              id="priceCents"
              name="priceCents"
              type="number"
              min={1}
              defaultValue={product?.priceCents ?? 1200000}
              required
            />
            <FieldDescription>
              Пример: 1200000 будет показано как {formatPrice(1200000)}.
            </FieldDescription>
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="isPublished" name="isPublished" defaultChecked={product?.isPublished ?? true} />
            <FieldLabel htmlFor="isPublished">Опубликован</FieldLabel>
          </Field>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="categoryName">Название категории</FieldLabel>
            <Input
              id="categoryName"
              name="categoryName"
              defaultValue={product?.category.name ?? "Верхняя одежда"}
              required
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="categorySlug">URL-часть категории</FieldLabel>
            <Input id="categorySlug" name="categorySlug" defaultValue={product?.category.slug ?? "outerwear"} />
          </Field>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="collectionName">Название коллекции</FieldLabel>
            <Input id="collectionName" name="collectionName" defaultValue={product?.collection?.name ?? ""} />
          </Field>
          <Field>
            <FieldLabel htmlFor="collectionSlug">URL-часть коллекции</FieldLabel>
            <Input id="collectionSlug" name="collectionSlug" defaultValue={product?.collection?.slug ?? ""} />
          </Field>
        </div>
        <Field>
          <FieldLabel htmlFor="imageUrls">URL изображений</FieldLabel>
          <Textarea id="imageUrls" name="imageUrls" value={imageUrls} onChange={(event) => setImageUrls(event.target.value)} />
          <FieldDescription>Один URL на строку. Загрузки UploadThing добавляют URL сюда.</FieldDescription>
          <UploadButton
            endpoint="productImage"
            content={{
              button({ isUploading, ready }) {
                if (isUploading) {
                  return "Загрузка..."
                }

                return ready ? "Загрузить изображения" : "Подготовка..."
              },
              allowedContent: "До 8 изображений по 4 МБ",
              clearBtn: "Очистить",
            }}
            onClientUploadComplete={(files) => {
              const urls = files.map((file) => file.url).filter(Boolean)
              setImageUrls((current) => [current, ...urls].filter(Boolean).join("\n"))
              toast.success("Изображение загружено")
            }}
            onUploadError={(error: Error) => {
              toast.error(error.message)
            }}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="variants">Варианты</FieldLabel>
          <Textarea id="variants" name="variants" defaultValue={variantLines(product)} required />
          <FieldDescription>Один вариант на строку: sku, размер, цвет, остаток.</FieldDescription>
        </Field>
      </FieldGroup>
      <Button type="submit">{product ? "Сохранить товар" : "Создать товар"}</Button>
    </form>
  )
}
