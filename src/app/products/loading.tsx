import {
  PageFrame,
  PageHeaderSkeleton,
  ProductGridSkeleton,
} from "@/components/skeletons/page-skeletons"
import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <PageFrame>
      <PageHeaderSkeleton />
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={index} className="h-8 w-24" />
        ))}
      </div>
      <ProductGridSkeleton />
    </PageFrame>
  )
}
