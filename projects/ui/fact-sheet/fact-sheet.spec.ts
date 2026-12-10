import { render } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';

import { JrFactSheet, type JrFactSheetFact } from './fact-sheet';

describe('JrFactSheet', () => {
  const facts: JrFactSheetFact[] = [
    { label: 'Place', value: 'Paris' },
    { label: 'Stack', value: 'Angular' },
  ];

  it('should render each fact as a dt and dd pair inside an item', async () => {
    const { container } = await render('<dl jr-fact-sheet [facts]="facts"></dl>', {
      imports: [JrFactSheet],
      componentProperties: { facts },
    });
    const sheet = container.querySelector('dl')!;
    expect(sheet.className).toBe('jr-fact-sheet jr-glass');
    const items = sheet.querySelectorAll('div.jr-fact-sheet__item');
    expect(items).toHaveLength(2);
    expect(items[1]!.querySelector('dt.jr-fact-sheet__term')).toHaveTextContent('Stack');
    expect(items[1]!.querySelector('dd.jr-fact-sheet__value')).toHaveTextContent('Angular');
  });

  it('should render nothing for an empty list', async () => {
    const { container } = await render('<dl jr-fact-sheet [facts]="[]"></dl>', { imports: [JrFactSheet] });
    expect(container.querySelectorAll('dt')).toHaveLength(0);
  });

  it('should throw without the required facts input', async () => {
    await expect(render('<dl jr-fact-sheet></dl>', { imports: [JrFactSheet] })).rejects.toThrow(/NG0950/);
  });
});
