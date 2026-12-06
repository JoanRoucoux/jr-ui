import { join } from 'node:path';

import { LIB_ROOT, entryFiles, entryNames, readText, stripComments } from './guards.spec-helper';

const STYLES = join(LIB_ROOT, 'styles');
const PUBLIC_HOOKS: Record<string, string[]> = {
  'glass-card': ['--jr-glass-card-padding'],
  'lang-switch': [
    '--jr-lang-switch-gap',
    '--jr-lang-switch-decoration',
    '--jr-lang-switch-radius',
    '--jr-lang-switch-item-padding',
    '--jr-lang-switch-hover',
    '--jr-lang-switch-offset',
    '--jr-lang-switch-opacity',
    '--jr-lang-switch-divider',
  ],
};

const declared = (css: string): Set<string> =>
  new Set([...stripComments(css).matchAll(/(--[\w-]+)\s*:/g)].map((match) => match[1] as string));

const used = (css: string): string[] => [
  ...new Set([...stripComments(css).matchAll(/var\(\s*(--[\w-]+)/g)].map((match) => match[1] as string)),
];

describe('design tokens', () => {
  const tokens = declared(readText(join(STYLES, 'tokens.css')));
  const base = readText(join(STYLES, 'base.css'));
  const known = new Set([...tokens, ...declared(base)]);

  it('declares every token used by styles/base.css', () => {
    expect(used(base).filter((name) => !known.has(name))).toEqual([]);
  });

  for (const entry of entryNames()) {
    for (const file of entryFiles(entry, '.css')) {
      it(`declares every token used by ${entry}`, () => {
        const css = readText(file);
        const local = declared(css);
        expect(
          used(css).filter(
            (name) => !known.has(name) && !local.has(name) && !(PUBLIC_HOOKS[entry] ?? []).includes(name),
          ),
        ).toEqual([]);
      });
    }
  }
});
