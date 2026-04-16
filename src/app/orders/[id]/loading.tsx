import {
  PageFrame,
  PageHeaderSkeleton,
  TableSkeleton,
} from "@/components/skeletons/page-skeletons"

export default function Loading() {
  return (
    <PageFrame>
      <PageHeaderSkeleton />
      <TableSkeleton rows={4} />
    </PageFrame>
  )
}
