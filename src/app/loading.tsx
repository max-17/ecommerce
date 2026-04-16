import {
  PageFrame,
  PageHeaderSkeleton,
  ProductGridSkeleton,
} from "@/components/skeletons/page-skeletons"
import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <PageFrame>
      <section className="flex min-h-[50svh] flex-col justify-center gap-8">
        <PageHeaderSkeleton />
        <div className="flex gap-3">
          <Skeleton className="h-8 w-28" />
          <Skeleton className="h-8 w-32" />
        </div>
      </section>
      <ProductGridSkeleton count={4} />
    </PageFrame>
  )
}
