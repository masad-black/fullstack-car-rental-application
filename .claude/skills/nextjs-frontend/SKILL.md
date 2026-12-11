---
name: nextjs-frontend
description: Builds and changes frontend code in Next.js (App Router) with strict TypeScript, Tailwind CSS, Redux Toolkit, Axios thunks, React Hook Form with Zod, and Vitest. Use for any frontend task such as "add a feature", "create a page", "build a form", "make a dashboard", "connect this API", "fix this component", "landing page", "product listing", "booking screen" or "write tests", in business, booking, e-commerce, admin or marketing projects, even if the stack is not named. Not for backend server or database code.
---

# Next.js frontend

Build features the way a production team would: self-contained, typed, and still working when the network is slow, the data is empty or the user clicks twice.

## Stack

| Concern      | Use                                                                   |
| ------------ | --------------------------------------------------------------------- |
| Framework    | Next.js, App Router, `src/` directory, `@/*` alias                    |
| Language     | TypeScript with `strict: true`. No `any`; use `unknown` and narrow it |
| Styling      | Tailwind CSS utility classes                                          |
| Client state | Redux Toolkit                                                         |
| API          | Separate REST backend, called with Axios inside RTK thunks            |
| Forms        | React Hook Form with a Zod schema                                     |
| Tests        | Vitest and Testing Library                                            |

Do not add another library for a job listed here without asking.

## Workflow for a feature

1. **Check the project first.** Read `package.json`, `next.config.ts` and one existing feature. Existing conventions win over this skill. Newer Next.js versions ship their docs in `node_modules/next/dist/docs/`; check there before using an API you are unsure of.
2. **Ask only about what you cannot guess**, mainly the API contract (URL, method, request and response shape, error body). If the backend is not ready, state the shape you assumed.
3. **Build only that feature.** Keep its code in its own folder and leave unrelated code as it is. No unrequested refactors, renames or extras. Mention other problems you notice instead of fixing them.
4. **Build in this order:** schema and types, API functions, slice and thunks, components, route, tests.
5. **Go through the edge cases** below.
6. **Verify** with the project's type check, lint, tests and build. Report what you ran and what failed or was skipped.

## Folder structure

```
src/
  app/                    routes only: page, layout, loading, error
    _store/               store.ts, StoreProvider.tsx
  features/<feature-name>/
    api/                  Axios calls
    model/                Zod schemas and types
    store/                slice and thunks
    components/           components and their tests
    hooks/                only if needed
    index.ts              the feature's public exports
  shared/                 used by two or more features: api, store, ui, utils
```

- Do not create top-level `components/`, `hooks/` or `services/` folders for feature code.
- Import a feature from outside only through its `index.ts`. A feature does not import another feature; compose them in `app/`, or move the common part to `shared/`.
- `shared/` does not import features. The one exception is the type-only import of `RootState` and `AppDispatch` from the store.
- Create only the subfolders the feature needs.

## Naming

- `camelCase` for variables, functions and parameters.
- `PascalCase` for classes, types and React components, and for component files (`BookingForm.tsx`).
- Other files `camelCase.ts`; folders `kebab-case`.
- Booleans read as questions: `isCreating`, `hasMore`. Thunks read as actions: `fetchBookings`, `createBooking`.

## Server and client

- Pages and layouts are Server Components by default. Add `'use client'` only to components that need state, effects, event handlers or the store.
- Public pages that need SEO (landing, product pages) fetch on the server. Interactive, per-user screens (dashboards, bookings) use thunks. Read `references/server-pages.md` before fetching on the server.
- `params` and `searchParams` are Promises: `await` them.

## Edge cases

Handle the ones that apply to the feature:

- Loading, error with a retry, empty, and success states
- Double submit: disable the button and block the second thunk
- Old responses arriving after newer ones; requests still running after the user leaves
- Server validation errors shown on the matching field, with the typed input kept
- Backend data in an unexpected shape (parse with Zod)
- Long text, missing optional values, narrow screens
- Destructive actions ask for confirmation
- Long lists are paginated
- Date-only values stay as `YYYY-MM-DD` strings; converting them through `Date` can shift the day by timezone
- Money is formatted with `Intl.NumberFormat`, and the backend decides the final price

## Reference files

Read the ones the task needs:

- `references/design.md`: colors, type, layout, interface text. For new pages and redesigns.
