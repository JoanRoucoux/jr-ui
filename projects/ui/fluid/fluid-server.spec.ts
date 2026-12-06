import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { renderApplication } from '@angular/platform-server';

import { afterEach, describe, expect, it, vi } from 'vitest';

import { JrFluidBackdrop, JrFluidHalo, JrFluidText } from './fluid';
import { resetEnv } from './fluid.spec-helper';

afterEach(resetEnv);

describe('server render', () => {
  it('should render the three components in the pending state and touch no browser API', async () => {
    const getContext = vi.spyOn(HTMLCanvasElement.prototype, 'getContext');
    const loopFrames: number[] = [];
    const observer = vi.fn();
    const media = vi.fn();
    vi.stubGlobal('requestAnimationFrame', () => {
      if (new Error().stack?.includes('internal/loop')) {
        loopFrames.push(1);
      }
      return 0;
    });
    vi.stubGlobal('IntersectionObserver', observer);
    vi.stubGlobal('matchMedia', media);

    @Component({
      selector: 'jr-server-root',
      imports: [JrFluidBackdrop, JrFluidHalo, JrFluidText],
      template: `
        <div jr-fluid-backdrop [edge]="1"></div>
        <div jr-fluid-halo></div>
        <h2 jr-fluid-text>Title</h2>
      `,
    })
    class ServerRoot {}

    const html = await renderApplication((context) => bootstrapApplication(ServerRoot, undefined, context), {
      document: '<html><body><jr-server-root></jr-server-root></body></html>',
    });

    expect(html.match(/data-fluid="pending"/g)).toHaveLength(3);
    expect(getContext).not.toHaveBeenCalled();
    expect(loopFrames).toEqual([]);
    expect(observer).not.toHaveBeenCalled();
    expect(media).not.toHaveBeenCalled();
  });
});
