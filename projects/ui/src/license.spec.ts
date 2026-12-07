import { join } from 'node:path';

import { LIB_ROOT, readText } from './guards.spec-helper';

describe('package license', () => {
  it('ships the same LICENSE as the repository root', () => {
    expect(readText(join(LIB_ROOT, 'LICENSE'))).toBe(readText(join(LIB_ROOT, '..', '..', 'LICENSE')));
  });
});
