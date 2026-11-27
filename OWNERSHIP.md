# File ownership

F = built in the foundation and frozen. After the freeze, changes go through the listed owner.

## Member 1: Museum Experience

| Path                                                                             | Notes                                                        |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `app/(public)/page.tsx`                                                          | Replaces the foundation placeholder                          |
| `app/(public)/explore/*`                                                         | Page and loading                                             |
| `app/not-found.tsx`, `app/error.tsx`                                             | Global states                                                |
| `features/landing/*`, `features/explorer/*`                                      | Hero, featured, galleries, search, filters, grid, quick-view |
| `components/layout/Navbar.tsx`, `components/layout/Footer.tsx`                   | F                                                            |
| `components/artifact/ArtifactCard.tsx`                                           | F                                                            |
| `components/ui/{Button,SectionHeading,GlassPanel,Modal,Skeleton,EmptyState}.tsx` | F                                                            |
| `app/globals.css`                                                                | F                                                            |
| `public/images/hero/*`                                                           |                                                              |

## Member 2: Artifact Management

| Path                                                                                      | Notes                                                       |
| ----------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| `app/(public)/artifacts/[id]/*`                                                           | Detail page, loading, not-found, metadata, ISR              |
| `app/admin/(dashboard)/{layout,page}.tsx`, `app/admin/(dashboard)/artifacts/*`            | Admin shell, table, new, edit                               |
| `features/artifacts/*`, `features/admin/*`                                                | Detail sections, forms, create/update/delete Server Actions |
| `lib/artifacts.ts`, `lib/artifact-schema.ts`, `lib/artifact-query.ts`, `lib/galleries.ts` | F                                                           |
| `types/artifact.ts`                                                                       | F                                                           |
| `data/artifacts.json`, `public/images/artifacts/*`                                        | F seed                                                      |

## Member 3: AR Experience

| Path                                | Notes                                                           |
| ----------------------------------- | --------------------------------------------------------------- |
| `app/(public)/ar/*`                 | Page and loading                                                |
| `app/admin/(dashboard)/qr/page.tsx` | Printable QR sheet, calls `requireAdminPage()`                  |
| `features/ar/*`                     | Camera, scanner, overlay, manual picker, fallbacks, optional 3D |
| `public/models/*`                   | Optional `.glb` files                                           |

## Member 4: Interactive Learning, API and Auth

| Path                                                            | Notes                                                                            |
| --------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `app/(public)/{favorites,quiz,feedback}/*`                      | Pages                                                                            |
| `app/admin/login/page.tsx`, `features/auth/*`                   | Login form, login and logout actions                                             |
| `app/api/artifacts/route.ts`, `app/api/artifacts/[id]/route.ts` | Artifact Route Handlers (GET public; POST, PUT, DELETE call `requireAdminApi()`) |
| `app/api/{quiz,feedback}/route.ts`                              | Quiz and feedback handlers                                                       |
| `features/{favorites,quiz,feedback}/*`                          | Components, actions, schemas                                                     |
| `proxy.ts`                                                      | Redirect convenience only                                                        |
| `lib/auth.ts`, `lib/session-token.ts`                           | F                                                                                |
| `lib/quiz.ts`, `data/quiz.json`, `data/feedback.json`           |                                                                                  |
| `context/*`, `components/ui/Toast.tsx`                          | F                                                                                |
| `types/{quiz,feedback,action}.ts`                               | F                                                                                |

## Frozen foundation (changes need two approvals)

`package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `app/layout.tsx`, `lib/navigation.ts`, `lib/utils.ts`, `hooks/*`, `.env.example`.

## Integration order

M4, then M2, then M1, then M3.

1. M4 merges: `FavoriteButton`, artifact API, login and logout.
2. M2 merges: detail page uses `FavoriteButton`; admin actions call `guardAdminAction()`.
3. M1 merges: explorer passes `<FavoriteButton />` into `ArtifactCard` through `actionSlot`.
4. M3 merges: AR panel links to detail pages; QR sheet sits behind admin login.
