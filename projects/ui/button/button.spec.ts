import { type RenderResult, render } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';

import { JrButton } from './button';

describe('JrButton', () => {
  const mount = (template: string, componentProperties: Record<string, unknown> = {}): Promise<RenderResult<unknown>> =>
    render(template, { imports: [JrButton], componentProperties });

  it('should default to the solid variant on a button host', async () => {
    const { container } = await mount('<button jr-button type="button">Go</button>');
    const button = container.querySelector('button')!;
    expect(button.className).toBe('jr-button jr-button--solid');
    expect(button).toHaveTextContent('Go');
    expect(button.querySelector('svg')).toBeNull();
  });

  it('should add the glass class for the glass variant', async () => {
    const { container } = await mount('<a jr-button variant="glass" href="#a">Go</a>');
    expect(container.querySelector('a')!.className).toBe('jr-button jr-button--glass jr-glass');
  });

  it('should add the dark glass class for the glass-dark variant', async () => {
    const { container } = await mount('<a jr-button variant="glass-dark" href="#a">Go</a>');
    expect(container.querySelector('a')!.className).toBe('jr-button jr-button--glass-dark jr-glass-dark');
  });

  it('should open an external anchor in a new tab with the icon and label after the content', async () => {
    const { container } = await mount(
      '<a jr-button [external]="true" newTabLabel="(new tab)" href="https://example.com">Docs</a>',
    );
    const link = container.querySelector('a')!;
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener');
    expect(link.firstChild?.textContent).toBe('Docs');
    expect(link.querySelector('jr-external-icon svg')).toHaveClass('jr-external-icon');
    expect(link.querySelector('.jr-external-icon__label')).toHaveTextContent('(new tab)');
  });

  it('should keep an internal anchor free of target and rel', async () => {
    const { container } = await mount('<a jr-button href="#a">Docs</a>');
    const link = container.querySelector('a')!;
    expect(link).not.toHaveAttribute('target');
    expect(link).not.toHaveAttribute('rel');
  });

  it('should show the icon but no target or rel on an external button host', async () => {
    const { container } = await mount('<button jr-button [external]="true" type="button">Docs</button>');
    const button = container.querySelector('button')!;
    expect(button).not.toHaveAttribute('target');
    expect(button).not.toHaveAttribute('rel');
    expect(button.querySelector('svg')).not.toBeNull();
  });

  it('should keep the consumer class and native attributes', async () => {
    const { container } = await mount('<button jr-button class="extra" type="submit">Go</button>');
    const button = container.querySelector('button')!;
    expect(button).toHaveClass('extra', 'jr-button');
    expect(button).toHaveAttribute('type', 'submit');
  });

  it('should show the icon without a label when external has no newTabLabel', async () => {
    const { container } = await mount('<a jr-button [external]="true" href="#a">Docs</a>');
    expect(container.querySelector('svg')).not.toBeNull();
    expect(container.querySelector('.jr-external-icon__label')).toBeNull();
  });

  it('should read the bare external attribute as true', async () => {
    const { container } = await mount('<a jr-button external href="https://example.com">Docs</a>');
    const link = container.querySelector('a')!;
    expect(link).toHaveAttribute('target', '_blank');
    expect(link.querySelector('svg')).not.toBeNull();
  });
});
