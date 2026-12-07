import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export const LIB_ROOT = join(process.cwd(), 'projects', 'ui');

const NON_ENTRY_FOLDERS = new Set(['src', 'styles', 'docs', 'navigate']);

export const readText = (path: string): string => readFileSync(path, 'utf8');

export const entryNames = (): string[] =>
  readdirSync(LIB_ROOT, { withFileTypes: true })
    .filter((item) => item.isDirectory() && !NON_ENTRY_FOLDERS.has(item.name))
    .map((item) => item.name)
    .sort();

export const entryFiles = (entry: string, extension: string): string[] => {
  const folder = join(LIB_ROOT, entry);
  return existsSync(folder)
    ? readdirSync(folder)
        .filter((name) => name.endsWith(extension))
        .sort()
        .map((name) => join(folder, name))
    : [];
};

export const stripComments = (css: string): string => css.replace(/\/\*[\s\S]*?\*\//g, '');

const OPAQUE_AT_RULES = /^@(keyframes|-webkit-keyframes|font-face|property)\b/;

export const extractSelectors = (css: string): string[] => {
  const source = stripComments(css);
  const selectors: string[] = [];
  const opaque: boolean[] = [];
  let prelude = '';

  for (const char of source) {
    if (char === '{') {
      const text = prelude.trim();
      const insideOpaque = opaque.includes(true);
      if (text.startsWith('@')) {
        opaque.push(OPAQUE_AT_RULES.test(text));
      } else {
        opaque.push(false);
        if (!insideOpaque) selectors.push(text);
      }
      prelude = '';
    } else if (char === '}') {
      opaque.pop();
      prelude = '';
    } else if (char === ';') {
      prelude = '';
    } else {
      prelude += char;
    }
  }

  return selectors;
};

export const splitTopLevel = (text: string, separators: string): string[] => {
  const parts: string[] = [];
  let depth = 0;
  let current = '';

  for (const char of text) {
    if (char === '(' || char === '[') depth++;
    if (char === ')' || char === ']') depth--;
    if (depth === 0 && separators.includes(char)) {
      parts.push(current);
      current = '';
    } else {
      current += char;
    }
  }

  parts.push(current);
  return parts;
};

export const selectorList = (prelude: string): string[] =>
  splitTopLevel(prelude, ',')
    .map((selector) => selector.trim())
    .filter(Boolean);

export const firstCompound = (selector: string): string =>
  splitTopLevel(selector.replace(/\s*([>+~])\s*/g, ' '), ' ').find((part) => part.length > 0) ?? '';

export const classesOf = (selector: string): string[] =>
  [...selector.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)].map((match) => match[1] as string);

export const blockOf = (className: string): string => className.split(/__|--/)[0] as string;

export const kebab = (name: string): string => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

export const ownedBlocks = (entry: string): Set<string> => {
  const blocks = new Set<string>();
  for (const file of entryFiles(entry, '.ts')) {
    if (/\.(spec|stories)\.ts$|\.spec-helper\.ts$/.test(file)) continue;
    for (const match of readText(file).matchAll(/export\s+class\s+Jr([A-Za-z0-9]+)/g)) {
      blocks.add(`jr-${kebab(match[1] as string)}`);
    }
  }
  return blocks;
};
