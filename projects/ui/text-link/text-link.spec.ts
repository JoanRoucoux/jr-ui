import { type RenderResult, render } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';

import { JrTextLink } from './text-link';

describe('JrTextLink', () => {
  const mount = (template: string): Promise<RenderResult<unknown>> => render(template, { imports: [JrTextLink] });

  it('should render a plain internal link', async () => {
    const { container } = await mount('<a jr-text-link href="#a">Code</a>');
    const link = container.querySelector('a')!;
    expect(link).toHaveClass('jr-text-link');
    expect(link).toHaveAttribute('href', '#a');
    expect(link).not.toHaveAttribute('target');
    expect(link).not.toHaveAttribute('rel');
    expect(link).not.toHaveAttribute('aria-describedby');
    expect(link.querySelector('svg')).toBeNull();
  });

  it('should open an external link in a new tab with the icon and label', async () => {
    const { container } = await mount(
      '<a jr-text-link [external]="true" newTabLabel="(new tab)" href="https://example.com">Code</a>',
    );
    const link = container.querySelector('a')!;
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener');
    expect(link.firstChild?.textContent).toBe('Code');
    expect(link.querySelector('.jr-external-icon__label')).toHaveTextContent('(new tab)');
  });

  it('should set aria-describedby from describedBy', async () => {
    const { container } = await mount('<a jr-text-link describedBy="hint" href="#a">Code</a>');
    expect(container.querySelector('a')).toHaveAttribute('aria-describedby', 'hint');
  });

  it('should read the bare external attribute as true', async () => {
    const { container } = await mount('<a jr-text-link external href="https://example.com">Code</a>');
    expect(container.querySelector('a')).toHaveAttribute('target', '_blank');
  });
});
