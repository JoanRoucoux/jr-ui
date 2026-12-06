# @joanroucoux/jr-ui

Angular component library of the joanroucoux.fr design system: glass cards on a lavender page, framed by a dark WebGL fluid. Standalone components with signal inputs, one entry point each, no Tailwind needed.

Browse every component, live, in the [Storybook](https://joanroucoux.github.io/jr-ui/).

## Installation

```bash
pnpm add @joanroucoux/jr-ui
```

Peer dependencies: `@angular/common` and `@angular/core`, `^22.0.0`.

## Setup

Load the three style sheets once, for example in the `styles` array of `angular.json`:

```json
"styles": [
  "node_modules/@joanroucoux/jr-ui/styles/fonts.css",
  "node_modules/@joanroucoux/jr-ui/styles/tokens.css",
  "node_modules/@joanroucoux/jr-ui/styles/base.css"
]
```

## Usage

The package root exports nothing. Each component folder is its own entry point, so your bundler only ships what you import:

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

Components are attribute components on the element the design system renders as root and carry no copy: every label, URL, image and accessible name is an input.

## More

- [Repository README](https://github.com/JoanRoucoux/jr-ui#readme)
- [Changelog](https://github.com/JoanRoucoux/jr-ui/blob/main/projects/ui/CHANGELOG.md)

MIT licensed.
