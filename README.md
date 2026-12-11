<div align="center">

[![CI](https://github.com/JoanRoucoux/jr-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/JoanRoucoux/jr-ui/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/@joanroucoux/jr-ui?logo=npm)](https://www.npmjs.com/package/@joanroucoux/jr-ui)
[![Storybook](https://img.shields.io/badge/Storybook-live-FF4785?logo=storybook&logoColor=white)](https://joanroucoux.github.io/jr-ui/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

</div>

# jr-ui

Angular component library of the joanroucoux.fr design system, published as `@joanroucoux/jr-ui`: glass cards on a lavender page, framed by a dark WebGL fluid. 31 standalone components with signal inputs, one entry point each.

Storybook, with a Docs page per component and the Foundations pages: https://joanroucoux.github.io/jr-ui/

## Installation

```sh
pnpm add @joanroucoux/jr-ui
```

Peer dependencies: `@angular/common` and `@angular/core`, `^22.0.0`. No Tailwind is needed.

## Setup

Load the three style sheets once, from the package `styles` folder. In an Angular application, add them to the `styles` array of `angular.json`:

```json
"styles": [
  "node_modules/@joanroucoux/jr-ui/styles/fonts.css",
  "node_modules/@joanroucoux/jr-ui/styles/tokens.css",
  "node_modules/@joanroucoux/jr-ui/styles/base.css"
]
```

`fonts.css` self-hosts the fonts with `url(./fonts/...)` paths relative to itself, so keep it out of a CSS `@import` chain that does not rebase them.

The technology icons of TechBadge and TechList are SVG files, not part of the JavaScript. Copy them to the folder served at `/tech/` with an `assets` entry of `angular.json`:

```json
"assets": [
  { "glob": "*.svg", "input": "node_modules/@joanroucoux/jr-ui/styles/tech", "output": "/tech" }
]
```

To serve them from another path or host, call `provideJrTechIconBase('/assets/tech/')` (from `@joanroucoux/jr-ui/tech-badge`) in the application providers. Without the files the icons are missing and each badge keeps its label.

## Usage

The package root exports nothing: import each component from its own entry point.

```ts
import { Component } from '@angular/core';

import { JrButton } from '@joanroucoux/jr-ui/button';
import { JrSection } from '@joanroucoux/jr-ui/section';

@Component({
  selector: 'app-example',
  imports: [JrSection, JrButton],
  template: `
    <section jr-section [index]="1" title="Services" lede="Short, readable pages.">
      <a jr-button href="/contact">Get in touch</a>
    </section>
  `,
})
export class Example {}
```

Components are attribute components on the element the design system renders as root (`button[jr-button]`, `ul[jr-tech-list]`) and carry no copy: every label, URL, image and accessible name is an input.

## Development

Prerequisites: Node 24 (see `.nvmrc`) and pnpm. Run `pnpm install`, then `pnpm start` for Storybook on http://localhost:6006, the only development surface. The scripts, the architecture and the conventions are in [AGENTS.md](AGENTS.md).

## License

[MIT](LICENSE)
