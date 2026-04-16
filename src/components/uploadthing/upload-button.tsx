"use client"

import { generateUploadButton } from "@uploadthing/react"

import type { OurFileRouter } from "@/server/uploadthing/core"

export const UploadButton = generateUploadButton<OurFileRouter>()
