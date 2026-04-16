import { createUploadthing, type FileRouter } from "uploadthing/next"

import { auth } from "@/auth"

const f = createUploadthing()

export const ourFileRouter = {
  productImage: f({
    image: {
      maxFileSize: "4MB",
      maxFileCount: 8,
    },
  })
    .middleware(async () => {
      const session = await auth()

      if (!session?.user.isAdmin) {
        throw new Error("Нет доступа")
      }

      return { userId: session.user.id }
    })
    .onUploadComplete(async ({ file, metadata }) => {
      return {
        uploadedBy: metadata.userId,
        name: file.name,
        url: file.ufsUrl,
      }
    }),
} satisfies FileRouter

export type OurFileRouter = typeof ourFileRouter
