# AGENTS.md

Guidance for AI coding agents working in this repository. See the [README](README.md) for the overview.

## Project

`@joanroucoux/jr-ui`: Angular 22 component library (`projects/ui`, standalone components, signals, prefix `jr`) developed and documented through Storybook, deployed to GitHub Pages (https://joanroucoux.github.io/jr-ui/). There is no application: Storybook is the only dev surface.

Package manager: **pnpm** (version pinned in the `packageManager` field of package.json). Node 24 (`.nvmrc`).

## Commands

| Command                    | Purpose                                      |
| -------------------------- | -------------------------------------------- |
| `pnpm install`             | Install dependencies                         |
| `pnpm start`               | Storybook dev server (http://localhost:6006) |
| `pnpm run test:coverage`   | Unit tests with coverage                     |
| `pnpm run test:storybook`  | Storybook story tests in Chromium            |
| `pnpm run lint`            | ESLint and Sheriff boundaries                |
| `pnpm run format:check`    | Prettier                                     |
| `pnpm run build`           | Library build into `dist/ui`                 |
| `pnpm run build-storybook` | Static Storybook into `storybook-static`     |

## Layout

- One folder per entry under `projects/ui/<entry>/`: `ng-package.json` (`{ "lib": { "entryFile": "index.ts" } }`), `index.ts`, `<entry>.ts`, `<entry>.css`, `<entry>.spec.ts`, `<entry>.stories.ts`.
- `projects/ui/src/public-api.ts` exports nothing. Consumers import `@joanroucoux/jr-ui/<entry>`.
- Cross-entry imports go through `@joanroucoux/jr-ui/<entry>` (tsconfig `paths`), never `../`. Sheriff enforces it: `sheriff.config.ts` allows an entry to import another only through a line in `depRules`, added by the change that creates the import. Stories may import any entry (ESLint turns the dependency rule off for `*.stories.ts`); production imports follow Sheriff.
- `projects/ui/styles`: `tokens.css` (tokens then the type scale), `base.css` (foundations), `fonts.css` and `fonts/` (woff2 files with their OFL texts). Shipped as ng-packagr assets.
- `projects/ui/docs`: the MDX foundation pages.

## Conventions

- Class `Jr<Name>`, standalone, signal `input()`, `input.required()` and `model()` only, no decorators, `ViewEncapsulation.None`, `styleUrl: './<entry>.css'`, default change detection.
- Attribute selector on the element the reference renders as its root, root classes through `host: { '[class]': 'classes()' }`.
- `<entry>.css` is the byte for byte concatenation of the design system stylesheets of that entry. Prettier ignores it (`.prettierignore`). Never edit it by hand to restyle.
- Library styles read only tokens that exist in `styles/tokens.css` or `styles/base.css`.
- No site copy in library code: no French text, person, company or product name, or route outside `*.stories.ts`, `*.spec.ts` and `docs/`.
- SSR safe: no `window`, `document`, `matchMedia` or WebGL access outside `afterNextRender` or a browser platform check.
- `console` is forbidden (ESLint).
- No comments in code, CSS or configuration.
- Docs use ASCII punctuation only and never join two clauses with a dash.

## Guards

Three specs in `projects/ui/src` fail the unit run on a violation:

- `css-scope.spec.ts`: every class starts with `jr-`, every selector starts with a class compound, every block belongs to a component class exported by its entry (`jr-glass` and `jr-glass-dark` are shared from `base.css`).
- `tokens-use.spec.ts`: every `var(--x)` in component CSS and `base.css` is declared in `tokens.css` or `base.css`.
- `no-copy.spec.ts`: no non-ASCII character and none of the forbidden words in library `.ts` and `.css` files.

## Testing

- Unit: Vitest through `ng test`, coverage thresholds 85 statements, 80 branches, 70 functions, 85 lines, stories excluded. They are enforced in `angular.json`.
- Storybook: every story runs in Chromium through the Vitest addon with `a11y.test: 'error'` and a focus ring guard (`.storybook/vitest.setup.ts`).

## Gotchas

- `styles/tokens.css` declares no `@font-face`: `fonts.css` owns the font faces, so importing `tokens.css` alone downloads no font.
- `.storybook/preview.css` sets only the body margin and background, like the design system previews: a font or color there would change inherited values and break the parity harness.
- pnpm 12 in front of the pinned pnpm 11 prints a banner on stdout that breaks the JSON read of `ng lint` when output is piped. Run through `npx pnpm@11.14.0` or without a pipe.
- Inputs named like native attributes (`title` on Section, SectionHead, ProjectCard, CertificationCard, Showcase and ContactIntro, `id` on the card composites and TimelineItem, `role` on TimelineItem and HeroIntro, `value` on FigureTile) are neutralized on the host with `[attr.x]: 'null'`, so a static attribute does not leak a tooltip or an ordinal.
- Storybook `cssMinify: false` (`.storybook/main.ts`) exists because the minifier folds `calc()` and the parity harness would show a sub pixel DIFF: do not undo it.
- The NavPill Gallery scopes axe `landmark-unique` to one nav because the design system preview itself renders two navs with the same label.
