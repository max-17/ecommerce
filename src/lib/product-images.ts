const fallbackProductImages: Record<string, string> = {
  "https://images.unsplash.com/photo-1506629905607-d405d7d3b0d2?auto=format&fit=crop&w=1200&q=80":
    "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80",
}

export function resolveProductImageUrl(url?: string | null) {
  if (!url) {
    return url
  }

  return fallbackProductImages[url] ?? url
}
