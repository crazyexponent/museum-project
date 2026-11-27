# Heritage: AR-Based Interactive Museum Guide

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Zod. One virtual museum, four galleries, 14 artifacts, QR-triggered camera overlay AR.

## What is built

Landing page, explorer (live search, gallery/category/period filters, sort, quick view), artifact detail pages (SSG + ISR + metadata), QR camera AR with manual fallback, favorites, quiz (server-scored), feedback form, admin login, artifact create/edit/delete, printable QR sheet, REST API. The optional 3D `model-viewer` is not included; the schema already has the optional `model` field for it.

Admin: open `/admin/login` and use the `ADMIN_PASSWORD` from `.env.local`.

## Run it

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Edit `.env.local` and set `ADMIN_PASSWORD` and a `SESSION_SECRET` of at least 32 characters.

| Command             | Purpose                                                          |
| ------------------- | ---------------------------------------------------------------- |
| `npm run dev`       | Development server                                               |
| `npm run typecheck` | TypeScript check                                                 |
| `npm run lint`      | ESLint                                                           |
| `npm run build`     | Production build (needs internet once, to download Google Fonts) |
| `npm run format`    | Prettier                                                         |

## Rules for every member

1. Only edit files you own (see `OWNERSHIP.md`). Ask the owner for changes to shared files.
2. No comments anywhere in code.
3. Never read or write `data/artifacts.json` directly. Use `lib/artifacts.ts`.
4. Every protected Server Action and Route Handler must verify admin itself. See "Security rule".
5. Pages that do not start with a full-screen hero add `page-top` to their outer element, because the navbar is fixed.

## Security rule

`proxy.ts` and the admin layout are only convenience redirects. The real check happens inside each protected function:

| Where                | Call                                                                  | On failure                     |
| -------------------- | --------------------------------------------------------------------- | ------------------------------ |
| Server Page / Layout | `await requireAdminPage()`                                            | redirects to `/admin/login`    |
| Route Handler        | `const denied = await requireAdminApi(); if (denied) return denied;`  | returns 401 JSON               |
| Server Action        | `const denied = await guardAdminAction(); if (denied) return denied;` | returns an error `ActionState` |

All three use `isAdmin()`, which verifies an HMAC-signed, expiring, HTTP-only cookie (`lib/session-token.ts`).

## Frozen interfaces (foundation-v1)

```ts
useFavorites() -> { favorites: string[], toggle(id), isFavorite(id), count, ready }
useToast()     -> { toast({ title, description?, variant? }), dismiss(id) }
<ArtifactCard artifact onQuickView? actionSlot? priority? />
<Modal open onClose title? variant? />
<EmptyState icon title message action? />
```

Repository (`lib/artifacts.ts`): `getAllArtifacts(query?)`, `getArtifactById(id)`, `getFeaturedArtifacts(limit?)`, `getRelatedArtifacts(id, limit?)`, `createArtifact(input)`, `updateArtifact(id, input)`, `deleteArtifact(id)`. Write functions throw `ArtifactError` with code `NOT_FOUND`, `DUPLICATE` or `INVALID`.

Shared validation: `artifactSchema` in `lib/artifact-schema.ts`, used by the repository, the admin forms and the API.

Query parsing shared by the API and the explorer: `parseArtifactQuery`, `filterArtifacts`, `getPeriods` in `lib/artifact-query.ts`. Sort keys: `name`, `oldest`, `newest`.

Environment: `ADMIN_PASSWORD`, `SESSION_SECRET`.

## Cache rule

After any create, update or delete, call `revalidatePath("/", "layout")` so the home page, explorer, artifact pages and footer credits all refresh.

## Images

The 14 images in `public/images/artifacts/` are generated placeholders, labelled as such. Before submission replace each with a real public-domain photograph (Wikimedia Commons, Met Open Access), then update that artifact's `image.src`, `image.credit`, `image.sourceUrl` and `image.license` in `data/artifacts.json` through the admin form. Check the license page of every file. Remote images are allowed from `upload.wikimedia.org`.

## Deployment note

Vercel's file system is read-only, so admin edits to the JSON file do not persist there. Run the admin demo locally and deploy a read-only copy, or add a hosted database later by changing only `lib/artifacts.ts`.
