# React + Vite

## Supabase local database

The Supabase CLI is pinned in the project. Start the local stack with Docker Desktop running:

```sh
npm run db:start
npm run db:lint
npm run db:test
npm run db:test:concurrency
npm run db:stop
```

Database changes live in `supabase/migrations/`. The demo seed is configured for the local development database only. Review migration SQL and test it locally before linking the CLI to Supabase Development and applying it with `supabase db push`.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
