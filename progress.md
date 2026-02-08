# Learning Progress

## Completed Steps

### Step 1: Initialize monorepo root
- Ran `pnpm init` at the root
- **Learned**: Monorepos let multiple packages share one repo, enabling shared deps and cross-references

### Step 2: Define workspace structure
- Created `pnpm-workspace.yaml` pointing to `packages/*`
- **Learned**: Workspaces are independent packages under one roof — pnpm deduplicates deps, symlinks local packages, and can run scripts across all of them

### Step 3: Create the backend package
- Ran `pnpm init` inside `packages/api`

### Step 4: Set up TypeScript
- Installed `typescript` and `@types/node`
- Generated `tsconfig.json` with `tsc --init`
- **Learned**: `target` = what JS version to compile down to. `module` = what import/export system to output (CommonJS vs ESM)

### Step 5: Configure tsconfig.json
- Set `outDir: ./dist`, `rootDir: ./src`, `strict: true`, `module: commonjs`, `target: ES2020`
- **Learned**: `esModuleInterop` bridges CommonJS and ESM so `import x from "y"` works with older packages
- **Learned**: `verbatimModuleSyntax` conflicts with `module: commonjs` when writing ESM imports — disabled it

### Step 6: Install Express
- Installed `express` and `@types/express`
- **Learned**: JS libraries need separate `@types/` packages for TypeScript type definitions (unless they ship their own)

### Step 7: Write first endpoint
- Created `packages/api/src/index.ts` with a `/api/health` endpoint on port 3001

### Step 8: Add API scripts and dev runner
- Added `build` (`tsc`), `start` (`node dist/index.js`), `dev` (`tsx src/index.ts`) scripts to `packages/api/package.json`
- Installed `tsx` as a dev dependency
- **Learned**: `tsx` uses esbuild to transpile TypeScript in memory on the fly — no compiled files on disk. Great for dev, but `tsc` is needed for production builds
- **Learned**: `tsc` with no arguments reads `tsconfig.json`; passing a specific file ignores it

### Step 9: Scaffold React frontend
- Ran `pnpm create vite packages/web --template react-ts`
- **Learned**: Vite serves `.tsx` files directly to the browser, transpiling on-demand via esbuild (in memory, not on disk)
- **Learned**: Vite uses native ES modules in dev (browser handles imports), switches to Rollup for production bundling
- **Learned**: HMR works via WebSocket — Vite watches files, tells browser which module changed, browser fetches and swaps just that module

### Step 10: Connect frontend to backend
- Configured Vite proxy in `vite.config.ts`: `/api` requests forward to `http://localhost:3001`
- Updated `App.tsx` to `fetch('/api/health')` and display the response
- **Learned**: Vite proxy avoids CORS issues — frontend fetches `/api/...` from same origin, Vite forwards to Express. Same fetch code works in production behind a reverse proxy
- **Learned**: React Compiler (React 19) automatically adds memoization at build time — replaces manual `useMemo`/`useCallback`

## Next Steps
- [ ] Create `packages/shared` — shared TypeScript types (e.g. `Todo` interface)
- [ ] Build todo API endpoints in `packages/api` (`GET /api/todos`, `POST /api/todos`, etc.)
- [ ] Build todo UI in `packages/web` (list, add, toggle complete)
- [ ] Learn how `packages/shared` is consumed by both api and web (pnpm workspace symlinks)
- [ ] Bundle and compile everything for production deployment
