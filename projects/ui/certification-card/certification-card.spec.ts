import { type RenderResult, render } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';

import { JrCertificationCard } from './certification-card';

describe('JrCertificationCard', () => {
  const mount = (attributes: string): Promise<RenderResult<unknown>> =>
    render(
      `<jr-certification-card id="safe" issuer="Issuer" title="Title" date="May 2024" newTabLabel="(new tab)" ${attributes} />`,
      {
        imports: [JrCertificationCard],
        componentProperties: { verify: { label: 'Verify', href: 'https://example.com' } },
      },
    );

  it('should render a compact article card with issuer, title and footer', async () => {
    const { container } = await mount('');
    const card = container.querySelector('article')!;
    expect(card).toHaveClass('jr-certification-card', 'jr-glass-card', 'jr-glass-card--compact');
    expect(card.querySelector('p.jr-certification-card__issuer')).toHaveTextContent('Issuer');
    const title = card.querySelector('h3')!;
    expect(title).toHaveClass('jr-certification-card__title');
    expect(title).toHaveAttribute('id', 'certification-title-safe');
    expect(card.querySelector('p.jr-certification-card__footer span.jr-certification-card__date')).toHaveTextContent(
      'May 2024',
    );
  });

  it('should render no link without verify', async () => {
    const { container } = await mount('');
    expect(container.querySelector('a')).toBeNull();
  });

  it('should render the verify link in a new tab described by the title', async () => {
    const { container } = await mount('[verify]="verify"');
    const link = container.querySelector('a.jr-certification-card__verify')!;
    expect(link).toHaveAttribute('href', 'https://example.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener');
    expect(link).toHaveAttribute('aria-describedby', 'certification-title-safe');
    expect(link).toHaveTextContent('Verify');
    expect(link.querySelector('.jr-external-icon__label')).toHaveTextContent('(new tab)');
  });

  it.each([2, 3, 4, 5, 6])('should render level %i as the matching heading', async (level) => {
    const { container } = await mount(`[level]="${level}"`);
    const headings = container.querySelectorAll('h2, h3, h4, h5, h6');
    expect(headings).toHaveLength(1);
    expect(headings[0]!.localName).toBe(`h${level}`);
  });

  it('should not leak id or title onto the host', async () => {
    const { container } = await mount('');
    const host = container.querySelector('jr-certification-card')!;
    expect(host).not.toHaveAttribute('id');
    expect(host).not.toHaveAttribute('title');
  });

  it('should throw without the required id', async () => {
    await expect(
      render('<jr-certification-card issuer="I" title="T" date="D" />', { imports: [JrCertificationCard] }),
    ).rejects.toThrow(/NG0950/);
  });
});
