# AGENTS.md

Guidance for AI coding agents working in this repository. See the [README](README.md) for the overview.

## Project

`@joanroucoux/jr-ui`: Angular 22 component library (`projects/ui`, standalone components, signals, prefix `jr`) that ports the joanroucoux.fr design system, developed and documented through Storybook, deployed to GitHub Pages (https://joanroucoux.github.io/jr-ui/). There is no application: Storybook is the only dev surface.

Package manager: **pnpm** (version pinned in the `packageManager` field of package.json). Node 26 (`.nvmrc`).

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

## Architecture

- One folder per entry under `projects/ui/<entry>/`, declared in the `exports` of `projects/ui/package.json` (`"./<entry>": "./<entry>/index.ts"`, which the library builder reads): `index.ts`, `<entry>.ts`, `<entry>.css`, `<entry>.spec.ts`, `<entry>.stories.ts`.
- `projects/ui/src/public-api.ts` exports nothing. Consumers import `@joanroucoux/jr-ui/<entry>`.
- Cross-entry imports go through `@joanroucoux/jr-ui/<entry>` (tsconfig `paths`), never `../`. Sheriff enforces it: `sheriff.config.ts` allows an entry to import another only through a line in `depRules`, added by the change that creates the import. Stories may import any entry (ESLint turns the dependency rule off for `*.stories.ts`).
- `projects/ui/styles`: `tokens.css` (tokens then the type scale), `base.css` (foundations), `fonts.css` and `fonts/` (woff2 files with their OFL texts), `tech/` (one SVG per `JrTechIcon`, named `<id>.svg`). Shipped as library build assets and exported as `@joanroucoux/jr-ui/styles/*`.
- `projects/ui/docs`: the MDX foundation pages.
- Components are attribute components on the element the design system renders as root: `button[jr-button]`, `ul[jr-tech-list]`, `div[jr-section-head]`. A root tag that varies uses the bare attribute `[jr-<entry>]` and the consumer picks the element.
- Exceptions are element components with a `display: contents` host, because Angular allows one component per element: `jr-external-icon` and the GlassCard rooted composites (`jr-project-card`, `jr-certification-card`, `jr-article-list`, `jr-skill-rows`, `jr-showcase`), which render a `jr-glass-card` inside.
- Root classes go through `host: { '[class]': 'classes()' }` (a `computed()`), so the DOM equals the design system DOM element for element.
- Every design system prop is a signal input with the same name, type and default. `children` is the default `<ng-content>`. A prop holding a node is a named slot, filled with `data-slot="<name>"` or `ngProjectAs`. `as`, `href`, `type`, `onClick` and `target` are not inputs: they are the host element, its native attributes and native events. `external` stays an input and binds `target="_blank"` and `rel="noopener"` on an anchor host.
- Inputs named like native attributes (`title`, `id`, `role`, `value`) are neutralized on the host with `[attr.x]: 'null'`, so a static attribute does not leak a tooltip or an ordinal.
- `navigate` is a non visual entry (no component, no CSS). `JrNavPill`, `JrFooterBar`, `JrLangSwitch` and `JrLinkRow` call the optional `JR_NAVIGATE` handler on a plain click of an internal anchor (the `href` stays in the DOM). The site wires it with `provideJrNavigate(() => { const router = inject(Router); return (url) => router.navigateByUrl(url); })`. The library depends on no router.
- Consumers import `styles/fonts.css`, `styles/tokens.css` and `styles/base.css`. No Tailwind is needed.
- Tech icons are files, not code: `JrTechBadge` renders `<img src="<base><id>.svg">` with the base from `JR_TECH_ICON_BASE` (default `/tech/`, `provideJrTechIconBase(url)`, both in the `tech-badge` entry). A consumer copies `node_modules/@joanroucoux/jr-ui/styles/tech/*.svg` to that folder with an `angular.json` `assets` glob (`output` `/tech`). Adding an icon means adding the id to `JR_TECH_ICON_IDS` and the file to `styles/tech`: `tech-badge.spec.ts` fails when the two differ. Storybook serves the folder at `/tech` through `staticDirs`.
- Fluid: the WebGL engine (`fluid/internal/engine.ts`: atlas, surface, shader, loop) is loaded by `import()` from the components after the first render, never at module load. The components keep `data-fluid="pending"` until the engine resolves and draws, so the server render touches no browser API. Specs await it with `flush()` from `fluid.spec-helper.ts`.

## Conventions

- Class `Jr<Name>`, standalone, signal `input()`, `input.required()` and `model()` only, no decorators, default change detection (do not add `ChangeDetectionStrategy.OnPush`), `styleUrl: './<entry>.css'`.
- Boolean inputs carry `transform: booleanAttribute` and numeric ones (`index`, `level`, `columns`) `numberAttribute`, so a bare or string attribute works. Exported types are named `Jr` plus the design system type name.
- `ViewEncapsulation.None` on every component, with every class under the `jr-` namespace.
- `<entry>.css` is the design system CSS byte for byte, the concatenation of the stylesheets of that entry. Prettier ignores it (`.prettierignore`). It is changed only together with the design system, never by hand to restyle.
- Library styles read only tokens that exist in `styles/tokens.css` or `styles/base.css`.
- No site copy in library code: no French text, person, company or product name, or route outside `*.stories.ts`, `*.spec.ts` and `docs/`. Components carry no copy: labels, URLs, images and accessible names are inputs.
- SSR safe: no `window`, `document`, `matchMedia` or WebGL access outside `afterNextRender` or a browser platform check.
- `console` is forbidden (ESLint). `verbatimModuleSyntax` is on: type-only imports use `import type` or `import { type X }`.
- Everything is written in English. Commits follow Conventional Commits, enforced by commitlint, and lint-staged formats and lints staged files.
- No comments in code, CSS or configuration.
- Docs use ASCII punctuation only and never join two clauses with a dash.
- Dependabot runs monthly. Minor and patch updates merge themselves through `.github/workflows/dependabot-auto-merge.yml` once the required checks pass, and majors are reviewed by hand.

## Storybook

- Stories are CSF3, co-located with their component, with manual `argTypes` (compodoc is not used). Attribute-selector components need a `render` with a `template` and a `moduleMetadata` decorator.
- Every component has `Components/<Name>` stories: `Default` (args drive every input), then `Gallery`, which reproduces the design system preview of that component (same props, same copy, same wrapper CSS) with `parameters.layout: 'fullscreen'`.
- Every component carries a `parameters.docs.description.component` and every `argType` a `description`. Descriptions follow one shape: a sentence saying what the component is, then `#### When to use`, `#### When not to use` and `#### Accessibility`.
- Test utilities (`fn`, `userEvent`, `within`, `expect`) come from the `storybook/test` subpath.
- `autodocs` is enabled globally via `tags` in `.storybook/preview.ts`: do not re-tag individual stories with it.
- There is a single light theme and no theme addon. `.storybook/preview.ts` loads `tokens.css`, `fonts.css` and `base.css`.
- Foundations MDX pages live in `projects/ui/docs/` and use `Meta` from `@storybook/addon-docs/blocks`.

## Testing

- Unit: Vitest through `ng test`, with template-string rendering and queries by role or label. Coverage thresholds are 85 statements, 80 branches, 70 functions, 85 lines, stories excluded, enforced in `angular.json`.
- Storybook: every story runs in Chromium through the Vitest addon (`.storybook/vitest.config.mts`) with `a11y.test: 'error'` and a focus ring guard (`.storybook/test-run.ts`, applied from `preview.ts` only during a test run: Storybook 11 forbids `setProjectAnnotations` in Vitest setup files) that fails a story listing every tabbable element with no visible outline.
- Three guard specs in `projects/ui/src` fail the unit run on a violation: `css-scope.spec.ts`, `tokens-use.spec.ts` and `no-copy.spec.ts`. See Gotchas.

## Release

The library is published to npm by [release.yml](.github/workflows/release.yml) through npm trusted publishing (OIDC, no token). Never run `npm publish` by hand.

1. In a PR, bump `version` in `projects/ui/package.json` and add the `## X.Y.Z` entry to `projects/ui/CHANGELOG.md`.
2. Merge the PR into `main`.
3. Push the tag `vX.Y.Z` on the merge commit. The workflow checks that the tag equals `v` + the library version and that the commit is on `main`, runs the CI checks, builds, then publishes `dist/ui` with provenance.
4. A second job creates the GitHub Release for the tag, using the `## X.Y.Z` section of the changelog as its notes (the heading must be exactly `## X.Y.Z`). It fails if a release for the tag already exists.

The Storybook is deployed to GitHub Pages by [storybook.yml](.github/workflows/storybook.yml) on every push to `main`, side by side with CI.

The first release needs a one-time bootstrap, because npm only accepts a trusted publisher on a package that exists: publish a `0.0.0` placeholder of `dist/ui` by hand with a token, configure `release.yml` as the trusted publisher on npmjs.com, then push `v0.1.0`.

## Gotchas

- The three guards. `css-scope.spec.ts`: every class starts with `jr-`, every selector starts with a class compound, every block belongs to a component class exported by its entry (`jr-glass` and `jr-glass-dark` are shared from `base.css`), which keeps `ViewEncapsulation.None` from leaking into a consumer. `tokens-use.spec.ts`: every `var(--x)` in component CSS and `base.css` is declared in `tokens.css` or `base.css`. `no-copy.spec.ts`: no non-ASCII character and none of the forbidden words (case insensitive, routes and French words included) in library `.ts` and `.css` files.
- Component CSS must not be edited without the design system: the DOM and CSS are compared with the design system, and a local edit makes the library drift from it. Change the design system first, then copy its CSS.
- `styles/tokens.css` declares no `@font-face`: `fonts.css` owns the font faces, so importing `tokens.css` alone downloads no font. Its `url(./fonts/...)` paths are relative to the file, so keep it out of a CSS `@import` chain that does not rebase them.
- Unit tests run with `"isolate": true` in `angular.json`: `fluid-server.spec.ts` calls `renderApplication`, which installs the server DOM adapter for the whole process, so in a shared worker every later spec renders into a domino document and jest-dom rejects its elements. Removing it fails CI (fewer workers) while passing on a machine with many cores.
- `.storybook/preview.css` sets only the body margin and background, like the design system previews: a font or color there would change inherited values and break the comparison with the design system.
- Storybook `cssMinify: false` (`.storybook/main.ts`) exists because the minifier folds `calc()` and the comparison with the design system would show a sub pixel difference: do not undo it.
- The NavPill Gallery scopes axe `landmark-unique` to one nav because the design system preview itself renders two navs with the same label.
- The fluid loop requests no frame while every surface is offscreen or the document is hidden, and follows `prefers-reduced-motion` through the media query `change` event. Specs that create a `FluidLoop` must remove their layers (`loop.spec.ts` does it in `afterEach`), because the loop listens on `document` and `window` and a leaked one reacts to the next spec events.
- Component CSS is unlayered, so a Tailwind utility on a jr host loses for every property the component sets (margin, padding, display, width): put layout on a wrapper or in site CSS with a higher specificity. `hidden` on a host with an explicit `display` only works through a `[hidden] { display: none !important }` rule in the consumer (Tailwind preflight has one).
- `projects/ui/LICENSE` is a copy of the root `LICENSE`, shipped in the package: `license.spec.ts` fails when they differ.
- An entry folder without its line in the `exports` of `projects/ui/package.json` gets no entry point in `dist/ui`, while Storybook and the unit tests still resolve it through the tsconfig `paths`: add the line with the folder.
- `pnpm-workspace.yaml` `allowBuilds` is required for native postinstall scripts (esbuild, ...): do not remove it.
