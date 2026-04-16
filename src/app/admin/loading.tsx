import {
  AdminCardsSkeleton,
  PageFrame,
  PageHeaderSkeleton,
} from "@/components/skeletons/page-skeletons"

export default function Loading() {
  return (
    <PageFrame>
      <PageHeaderSkeleton />
      <AdminCardsSkeleton />
    </PageFrame>
  )
}
