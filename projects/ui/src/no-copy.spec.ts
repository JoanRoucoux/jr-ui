import { readdirSync } from 'node:fs';
import { join } from 'node:path';

import { LIB_ROOT, readText } from './guards.spec-helper';

const FORBIDDEN = /joan|roucoux|cairn|nouvel onglet/i;
const NON_ASCII = /[^\t\n\r -~]/;

const sources = (folder: string): string[] =>
  readdirSync(folder, { withFileTypes: true }).flatMap((item) => {
    const path = join(folder, item.name);
    if (item.isDirectory()) return item.name === 'docs' ? [] : sources(path);
    const isSource = /\.(ts|css)$/.test(item.name) && !/\.(spec|stories)\.ts$/.test(item.name);
    return isSource ? [path] : [];
  });

describe('library sources carry no copy', () => {
  for (const file of sources(LIB_ROOT)) {
    it(`${file.slice(LIB_ROOT.length + 1)} has no site copy`, () => {
      const text = readText(file);
      expect(NON_ASCII.test(text)).toBe(false);
      expect(FORBIDDEN.test(text)).toBe(false);
    });
  }
});
