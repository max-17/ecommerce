# Project Agent Guidelines

## Project Stack

- Build this ecommerce app with Next.js App Router, Bun, TypeScript, Tailwind CSS, shadcn/ui, Prisma, Neon Postgres, UploadThing, Auth.js with Google OAuth, and Vercel deployment.
- Treat `/Users/max/Desktop/projects/ecommerce` as the project root.

## UI And Design System

- Use stock shadcn/ui styling and composition by default.
- Do not customize shadcn component internals or add one-off visual class overrides unless the user explicitly asks for that change.
- Broad visual changes must flow through centralized design-system configuration, such as font variables, CSS theme tokens, border radius tokens, spacing scale, and shadcn configuration where applicable.
- Keep the design system easy to retheme with minimal code changes for font, color scheme, roundness, spacing, and related foundational styling.
- When composing Base UI button-like primitives such as `Dialog.Close`, `Dialog.Trigger`, `SheetClose`, or `SheetTrigger`, preserve native button semantics. Do not render links or other non-button elements through those primitives unless the primitive is explicitly configured for non-button rendering. If navigation is needed from a close/trigger action, use a real button and navigate in the click handler instead of rendering a `Link`.

## Data And Routing

- Prefer Server Components and cached server functions for reads.
- Prefer Server Actions for mutations.
- Avoid application data API routes unless they are absolutely needed for caching or integration behavior.
- Route handlers are allowed when a framework or third-party integration requires them, including Auth.js, UploadThing, explicit cache revalidation, or webhooks.
- Do not create or hand-edit Prisma migration files manually. Only create migrations with `prisma migrate` commands.

## Storefront

- Optimize the storefront for fast first load and minimal client JavaScript.
- Keep product and category pages server-rendered where practical.
- Make storefront routes SEO-ready with clean URLs, metadata, and image optimization.
- Use Server Actions and server-side data access for checkout and account flows whenever practical.

## Vercel Deployment

- Keep Vercel compatibility in mind for environment variables, build commands, Prisma generation, runtime choices, and cache revalidation.
- Do not introduce infrastructure choices that make deployment to Vercel difficult without explicit user approval.

## Commerce V1

- Build a fashion store MVP.
- Require login before checkout.
- Do not add a real payment processor in v1.
- Checkout should create persisted mock/test orders rather than processing payment.
