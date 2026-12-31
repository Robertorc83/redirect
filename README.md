# Clay Studio

Web app for selling handmade clay pieces and pottery workshops. "Clay Studio" is a placeholder name (`src/presentation/config/site.ts`).

Next.js (App Router), TypeScript, Tailwind CSS v4, ESLint, Prettier.

## Setup

1. Copy `.env.example` to `.env.local` and fill in `SESSION_SECRET`.
2. Run `npm run db:migrate`, then optionally `npm run db:seed` for the sample catalogue.
3. Run `npm run admin:create -- you@example.com`. It prints a generated password. Set `ADMIN_PASSWORD` to choose your own, and run it again to reset a password.

The admin area is at `/admin/login`. Local data lives in `.cloudflare/state`.

## Deployment

The site runs on Cloudflare Workers through [vinext](https://github.com/cloudflare/vinext), with a D1 database, an R2 bucket for photos and Cloudflare Images for re-encoding them. The account and database ids are in `cloudflare.resources.ts`, so deploys from another account fail.

1. Log in once with `npx cf auth create redirect-personal`, then `npx cf auth activate redirect-personal`.
2. If the schema changed, run `npm run db:migrate -- --remote`.
3. Run `npm run deploy`.

`db:seed` and `admin:create` also accept `--remote` to change the live database.

## Commands

| Command             | What it does                        |
| ------------------- | ----------------------------------- |
| `npm run dev`       | Development server                  |
| `npm run build`     | Production build                    |
| `npm run preview`   | Run the production build locally    |
| `npm run deploy`    | Build and deploy to Cloudflare      |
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
- **Store photos elsewhere:** implement `PhotoStorage` and swap it in `infrastructure/container.ts`. The current one re-encodes with Cloudflare Images and stores in R2.
- **Change the time zone:** edit `timeZone` in `src/presentation/config/site.ts`. The admin form and the public pages both use it.
- **Change the theme:** edit the tokens in `src/app/globals.css` and the fonts in `src/app/fonts.ts`.

Sample workshop dates are set relative to the day you run the seed.
