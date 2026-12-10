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

  it('reads selectors through media queries and skips keyframes', () => {
    const css = '.jr-a { x: 1; } @media (min-width: 1px) { .jr-b, .jr-c .d { y: 2; } } @keyframes k { from { a: 1; } }';
    expect(extractSelectors(css).flatMap(selectorList)).toEqual(['.jr-a', '.jr-b', '.jr-c .d']);
    expect(firstCompound('.jr-c > .d')).toBe('.jr-c');
    expect(blockOf('jr-card__title--big')).toBe('jr-card');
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
