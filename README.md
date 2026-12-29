# AnkiFa

AnkiFa is a minimal React and NestJS workspace. The frontend mounts an empty `App` component in `apps/web/src/App.tsx`. NestJS starts with an empty module in `apps/api/src/app.module.ts`.

## Run locally

Use Node.js 22.13 or later in the 22 series, or Node.js 24, with npm 10 or later. I verified the project with Node.js 22.18.0 and npm 10.9.3.

From the project root, run these commands. Skip the first command if you already installed the dependencies.

```sh
npm ci
npm run dev
```

Open [the web app](http://127.0.0.1:5173) after Nest reports that it started. The page is blank until you add a component. Press Ctrl+C to stop both processes.

The API listens on `127.0.0.1:3100` by default. Port 3000 was occupied during setup. To use a different API port, set `PORT` before starting both processes. For example, on Linux or macOS run `PORT=3200 npm run dev`. Vite reads the same variable for its proxy. Set `HOST` when running the built server if it needs to listen on another interface.

## Build and verify

| Command          | Result                                                                                       |
| ---------------- | -------------------------------------------------------------------------------------------- |
| `npm run check`  | Checks formatting, lint rules and types, then builds both apps.                              |
| `npm run format` | Applies Prettier formatting.                                                                 |
| `npm run build`  | Writes the browser assets to `apps/web/dist` and the compiled API to `apps/api/dist`.        |
| `npm start`      | Serves the built app and API from [one address](http://127.0.0.1:3100). Run the build first. |

For a deployment, retain both output directories in their workspace locations and install runtime dependencies with `npm ci --omit=dev` after building.

## Why these choices

**One npm workspace.** The client and API have separate package manifests and share a lockfile. A single install resolves both dependency trees. The root scripts run the same checks across the project. Strict engine and peer dependency checks catch incompatible versions during installation. [npm workspaces](https://docs.npmjs.com/cli/v10/using-npm/workspaces/) · [npm ci](https://docs.npmjs.com/cli/v10/commands/npm-ci/)

**React 19 and Vite 8.** Vite provides TypeScript and JSX transforms, React Fast Refresh and a production bundle. Vite forwards relative `/api` requests in development, and Nest serves the built files in production. Both modes use a single browser origin. [React setup](https://react.dev/learn/build-a-react-app-from-scratch) · [Vite guide](https://vite.dev/guide/) · [Vite proxy](https://vite.dev/config/server-options.html#server-proxy)

**NestJS 12 and Express.** The default HTTP adapter serves the built frontend. The empty root module is where you register controllers and providers. [Nest first steps](https://github.com/nestjs/docs.nestjs.com/blob/master/content/first-steps.md)

**TypeScript 6.0 and native ES modules.** The installed typescript-eslint version requires TypeScript below 6.1. Both apps use strict checking, including checks for possibly missing indexed values. The web app uses bundler resolution. The API uses NodeNext, explicit `.js` import paths and decorator metadata for Nest. The compiler emits the API directly and Node watches the output. This avoids the Nest CLI dependency that required a newer Node patch on this machine. [TypeScript resolution](https://www.typescriptlang.org/tsconfig/moduleResolution.html) · [Decorator metadata](https://www.typescriptlang.org/tsconfig/emitDecoratorMetadata.html) · [Node watch mode](https://nodejs.org/api/cli.html#--watch)

**Checks.** React Strict Mode adds development checks. ESLint checks TypeScript and React Hooks, while Prettier handles formatting. [React Strict Mode](https://react.dev/reference/react/StrictMode) · [typescript-eslint](https://typescript-eslint.io/getting-started/)
