# Clay Studio

Web app for selling handmade clay pieces and pottery workshops. "Clay Studio" is a placeholder name (`src/presentation/config/site.ts`).

Next.js (App Router), TypeScript, Tailwind CSS v4, ESLint, Prettier.

## Setup

1. Copy `.env.example` to `.env.local` and fill in `DATABASE_URL` (Postgres) and `SESSION_SECRET`.
2. Run `npm run db:migrate`, then optionally `npm run db:seed` for the sample catalogue.
3. Run `npm run admin:create -- you@example.com`. It prints a generated password. Set `ADMIN_PASSWORD` to choose your own, and run it again to reset a password.

The admin area is at `/admin/login`. Builds need database access, because catalogue pages are pre-rendered.

## Getting started

Needs Node.js 24 or newer. The local database is a SQLite file in `.data/`.

```sh
npm install
cp .env.example .env.local   # then fill in SESSION_SECRET
npm run db:migrate
npm run db:seed              # optional sample catalogue
npm run admin:create -- you@example.com
npm run dev
```

## Commands

| Command             | What it does                        |
| ------------------- | ----------------------------------- |
| `npm run dev`       | Development server                  |
| `npm run build`     | Production build                    |
| `npm run check`     | Formatting, lint and types together |
| `npm test`          | Auth and validation tests           |
| `npm run lint:fix`  | Fix lint problems                   |
| `npm run format`    | Format all files                    |
| `npm run typecheck` | Generate route types, run `tsc`     |

## Structure

```
src/
  domain/           Entities, business rules, ports (interfaces). No framework code.
  application/      Use cases. Depends only on domain.
  infrastructure/   Implements the ports. container.ts wires everything together.
  presentation/     UI, depends on domain types only.
    components/
      atoms/        Button, Badge, Heading...
      molecules/    ProductCard, WorkshopCard...
      organisms/    SiteHeader, ProductGrid...
      templates/    Page layouts, fed through props
  app/              Routes. Fetches through _queries/ and renders a template.
```

ESLint enforces both the layer direction and the atomic order, so a wrong import fails `npm run lint`.

## Common changes

- **Change stored fields:** edit `infrastructure/db/schema.ts`, then run `npm run db:generate` and `npm run db:migrate`.
- **Store photos elsewhere:** implement `PhotoStorage` and swap it in `infrastructure/container.ts`. The current one writes to `.data/photos`, so it needs a persistent disk.
- **Change the time zone:** edit `timeZone` in `src/presentation/config/site.ts`. The admin form and the public pages both use it.
- **Change the theme:** edit the tokens in `src/app/globals.css` and the fonts in `src/app/fonts.ts`.
- **Refresh cached data after a write:** queries are cached for hours under the `products` and `workshops` tags. Admin actions already refresh them; changes made directly in the database do not.

Sample workshop dates are set relative to the day you run the seed.
