import { readdirSync } from 'node:fs';
import { join } from 'node:path';

import { LIB_ROOT, readText } from './guards.spec-helper';

const FORBIDDEN = /joan|roucoux|cairn|nouvel onglet|joanroucoux.fr|mentions-legales|competences|projets/i;
const NON_ASCII = /[^\t\n\r -~]/;
const PACKAGE_SPECIFIER = /(['"])@joanroucoux\/jr-ui[^'"]*\1/g;

const hasCopy = (text: string): boolean => {
  const code = text.replace(PACKAGE_SPECIFIER, "''");
  return NON_ASCII.test(code) || FORBIDDEN.test(code);
};

const sources = (folder: string): string[] =>
  readdirSync(folder, { withFileTypes: true }).flatMap((item) => {
    const path = join(folder, item.name);
    if (item.isDirectory()) return item.name === 'docs' ? [] : sources(path);
    const isSource = /\.(ts|css)$/.test(item.name) && !/\.(spec|stories)\.ts$/.test(item.name);
    return isSource ? [path] : [];
  });

describe('library sources carry no copy', () => {
  it('lets a package import through', () => {
    expect(hasCopy("import { JrButton } from '@joanroucoux/jr-ui/button';")).toBe(false);
  });

  it.each(['cairn', 'joanroucoux.fr', '/mentions-legales', 'Competences', 'projets'])(
    'rejects %s in any case',
    (word) => {
      expect(hasCopy(`export const route = '${word}';`)).toBe(true);
    },
  );

  it('rejects a forbidden name', () => {
    expect(hasCopy("export const label = 'Cairn';")).toBe(true);
  });

  it('rejects a non-ASCII character', () => {
    expect(hasCopy(`export const label = 'caf${String.fromCharCode(233)}';`)).toBe(true);
  });

  for (const file of sources(LIB_ROOT)) {
    it(`${file.slice(LIB_ROOT.length + 1)} has no site copy`, () => {
      expect(hasCopy(readText(file))).toBe(false);
    });
  }
});
