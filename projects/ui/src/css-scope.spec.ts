import {
  blockOf,
  classesOf,
  entryFiles,
  entryNames,
  extractSelectors,
  firstCompound,
  ownedBlocks,
  readText,
  selectorList,
} from './guards.spec-helper';

const SHARED_BLOCKS = new Set(['jr-glass', 'jr-glass-dark']);

describe('component CSS scope', () => {
  const entries = entryNames();

  it('finds the entries', () => {
    expect(Array.isArray(entries)).toBe(true);
  });

  for (const entry of entries) {
    describe(entry, () => {
      const files = entryFiles(entry, '.css');
      const owned = ownedBlocks(entry);

      it('has a stylesheet', () => {
        expect(files.length).toBeGreaterThan(0);
      });

      for (const file of files) {
        const selectors = extractSelectors(readText(file)).flatMap(selectorList);

        it('prefixes every class with jr-', () => {
          const offenders = selectors.flatMap(classesOf).filter((name) => !name.startsWith('jr-'));
          expect(offenders).toEqual([]);
        });

        it('starts every selector with a class compound and uses no id', () => {
          const offenders = selectors.filter(
            (selector) => !/\.[_a-zA-Z-]/.test(firstCompound(selector)) || selector.includes('#'),
          );
          expect(offenders).toEqual([]);
        });

        it('names only blocks owned by a component of the entry', () => {
          const offenders = [...new Set(selectors.flatMap(classesOf).map(blockOf))].filter(
            (block) => !owned.has(block) && !SHARED_BLOCKS.has(block),
          );
          expect(offenders).toEqual([]);
        });
      }
    });
  }
});
