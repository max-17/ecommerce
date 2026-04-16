import type { Metadata } from "next"
import Link from "next/link"

import { signInWithGoogle } from "@/app/actions/auth"
import { SiteHeader } from "@/components/layout/site-header"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Вход",
  description: "Войдите, чтобы оформлять заказы и управлять тестовыми заказами.",
}

export default function SignInPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex min-h-[70svh] w-full max-w-md flex-col justify-center gap-6 px-6 py-10">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight">Вход</h1>
          <p className="text-muted-foreground">
            Для оформления заказа и доступа в админку нужен вход через Google.
          </p>
        </div>
        <form action={signInWithGoogle}>
          <Button type="submit">Продолжить с Google</Button>
        </form>
        <Button nativeButton={false} render={<Link href="/products" />} variant="ghost">
          Вернуться к товарам
        </Button>
      </main>
    </>
  )
}
