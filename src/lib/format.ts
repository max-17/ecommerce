export function formatPrice(amount: number) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "UZS",
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat("ru-RU", {
    dateStyle: "medium",
  }).format(date)
}

export function formatOrderStatus(status: string) {
  const labels: Record<string, string> = {
    PENDING: "Ожидает обработки",
    PROCESSING: "В обработке",
    FULFILLED: "Выполнен",
    CANCELLED: "Отменен",
  }

  return labels[status] ?? status
}

export function formatPaymentStatus(status: string) {
  const labels: Record<string, string> = {
    MOCK: "Тестовая оплата",
  }

  return labels[status] ?? status
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
}
