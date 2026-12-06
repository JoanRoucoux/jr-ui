# jr-ui

Angular component library of the joanroucoux.fr design system, published as `@joanroucoux/jr-ui`: glass cards on a lavender page, framed by a dark WebGL fluid. Every component is a standalone attribute component with signal inputs, ported one for one from the design system reference.

Storybook: https://joanroucoux.github.io/jr-ui/

## Install

```sh
pnpm add @joanroucoux/jr-ui
```

Peer dependencies: `@angular/common` and `@angular/core` `^22.0.0`.

## Use

Load the style sheets once, in this order, from the package `styles` folder: `fonts.css`, `tokens.css`, `base.css`. Import each component from its own entry point:

```ts
import { JrButton } from '@joanroucoux/jr-ui/button';
```

Components carry no copy: every label, URL, image and accessible name is an input.

## Develop

| Command                    | Purpose                                      |
| -------------------------- | -------------------------------------------- |
| `pnpm install`             | Install dependencies                         |
| `pnpm start`               | Storybook dev server (http://localhost:6006) |
| `pnpm run test:coverage`   | Unit tests with coverage                     |
| `pnpm run test:storybook`  | Storybook story tests in Chromium            |
| `pnpm run lint`            | ESLint, Sheriff boundaries                   |
| `pnpm run format:check`    | Prettier                                     |
| `pnpm run build`           | Library build (ng-packagr) into `dist/ui`    |
| `pnpm run build-storybook` | Static Storybook into `storybook-static`     |

## License

MIT
