import { render } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';

import { JrContactIntro } from './contact-intro';

describe('JrContactIntro', () => {
  it('should render the title, text and the projected actions', async () => {
    const { container } = await render(
      `<div jr-contact-intro title="Talk" text="A question">
        <ng-container ngProjectAs="[data-slot=actions]"><a href="#one">One</a><a href="#two">Two</a></ng-container>
      </div>`,
      { imports: [JrContactIntro] },
    );
    const root = container.querySelector('div')!;
    expect(root).toHaveClass('jr-contact-intro');
    expect(root).not.toHaveAttribute('title');
    expect(root.querySelector('h2.jr-contact-intro__title')).toHaveTextContent('Talk');
    expect(root.querySelector('p.jr-contact-intro__text')).toHaveTextContent('A question');
    expect(root.querySelectorAll('p.jr-contact-intro__actions > a')).toHaveLength(2);
  });

  it('should throw without the required inputs', async () => {
    await expect(render('<div jr-contact-intro></div>', { imports: [JrContactIntro] })).rejects.toThrow(/NG0950/);
  });
});
