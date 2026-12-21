# Changelog

## 0.3.1

Changed:

- The package is built with the `@angular/build:library` builder instead of ng-packagr. Import paths, exports, style sheets and assets are unchanged.
- `tslib` is no longer a dependency of the package, the published code never imported it.
- The published `package.json` files also declare `types`, and the root one declares `main`.
- The lazy Fluid engine chunk is renamed to `fesm2022/engine-<hash>.mjs`.

## 0.3.0

Added:

- TechBadge icons `modelcontextprotocol` (Model Context Protocol) and `openapiinitiative` (OpenAPI), from Simple Icons in their brand colours, shipped in `styles/tech/` like the others (40 icons).

## 0.2.0

Breaking:

- TechBadge no longer inlines the technology icons as data URIs. It renders `<img src="<base><id>.svg">` and the 38 SVG files ship in the package under `styles/tech/`. `JR_TECH_ICONS` (the id to data URI map) is removed, replaced by `JR_TECH_ICON_IDS` (the list of ids) and the new `JR_TECH_ICON_BASE` token with `provideJrTechIconBase(url)`, exported by `@joanroucoux/jr-ui/tech-badge`. The default base is `/tech/`. Migration: copy the files to the folder the base points at with an `angular.json` assets entry, for example `{ "glob": "*.svg", "input": "node_modules/@joanroucoux/jr-ui/styles/tech", "output": "/tech" }` (the `output` is relative to the build output, so the files are served from `/tech/`), or serve them elsewhere and call `provideJrTechIconBase('/assets/tech/')`. A consumer that read `JR_TECH_ICONS` must use `JR_TECH_ICON_IDS` and build the url from its own base.

Changed:

- Fluid: the WebGL engine (atlas, surface, shader, loop) is a separate chunk loaded by a dynamic import in the browser after the first render. The server render touches no browser API and keeps `data-fluid="pending"`.
- Fluid: every loop requests no animation frame while all its surfaces are offscreen or the document is hidden, and resumes on return.
- Fluid: `prefers-reduced-motion` is observed live. Switching it on stops the loops after one still frame, switching it off restarts them, with no reload.
- Showcase: each screenshot (`desktop` and `mobile`) accepts optional `srcset`, `sizes`, `width` and `height`, so a phone does not download the desktop screenshot. Without them the output is unchanged (`width` and `height` default to 1440 by 900 and 390 by 844).
- TechBadge: the icon image is `loading="lazy"` and `decoding="async"`.
- LangSwitch inside NavPill: the link hover and focus shapes are pill shaped like the other links and the link is 38 px high, so the NavPill is 2 px shorter than before.
- Hover and active feedback (opacity 0.72 and 0.55, as TextLink) on TimelineItem details summary, CertificationCard verify link, ArticleList title links and FooterBar links. Inactive Showcase tabs get the glass dark hover and active fills.
- The CertificationCard verify link and the FooterBar links have a hit area of at least 24 by 24 px (2 px of vertical padding).
- Showcase tabs wrap under 520 px instead of scrolling, so no label is clipped at 320 and 390 px. Wider layouts are unchanged.
- Typography: `text-wrap: balance` on the HeroIntro pitch (max width 60ch, two balanced lines on desktop) and on the CertificationCard title, `text-wrap: pretty` on the ProjectCard and Showcase descriptions, the TimelineItem points and the ContactIntro text.

## 0.1.0

- Initial release: 31 components ported from the joanroucoux.fr design system, with the tokens, base and fonts style sheets.
