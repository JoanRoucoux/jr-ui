import {
  Component,
  DestroyRef,
  ElementRef,
  ViewEncapsulation,
  afterNextRender,
  afterRenderEffect,
  booleanAttribute,
  computed,
  inject,
  input,
  numberAttribute,
  signal,
} from '@angular/core';

import type { FluidSurface } from './internal/surface';

export type JrFluidState = 'pending' | 'live' | 'flat';

type FluidEngine = typeof import('./internal/engine');

const loadEngine = (): Promise<FluidEngine> => import('./internal/engine');

const BACKDROP_MAX_PIXEL_RATIO = 1.5;
const BACKDROP_MAX_SIDE = 2000;
const HALO_WIDTH = 192;
const TEXT_SOURCE_WIDTH = 512;
const TEXT_SOURCE_HEIGHT = 128;
const TEXT_SOURCE_CROP_WIDTH = 380;
const TEXT_BLUR = 0.12;
const TEXT_MAX_PIXEL_RATIO = 2;
const SAFARI_BLUR_DIVISOR = 8;

type Scratch = { canvas: HTMLCanvasElement; context: CanvasRenderingContext2D };

@Component({
  selector: 'div[jr-fluid-backdrop]',
  template: '<canvas class="jr-fluid-backdrop__canvas"></canvas>',
  styleUrl: './fluid.css',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'jr-fluid-backdrop',
    'aria-hidden': 'true',
    '[attr.data-fluid]': 'state()',
    '[attr.data-edge]': 'edge()',
  },
})
export class JrFluidBackdrop {
  readonly edge = input.required<1 | -1>();

  protected readonly state = signal<JrFluidState>('pending');

  readonly #host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  readonly #destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => this.#start());
  }

  #start(): void {
    const canvas = this.#host.querySelector('canvas')!;
    let alive = true;
    let remove: (() => void) | undefined;
    let surface: FluidSurface | undefined;
    const stop = (): void => {
      alive = false;
      remove?.();
    };
    this.#destroyRef.onDestroy(() => {
      stop();
      surface?.dispose();
    });
    loadEngine().then(
      (engine) => {
        if (!alive) {
          return;
        }
        const created = engine.createFluidSurface(canvas, () => {
          this.state.set('flat');
          stop();
        });
        if (!created) {
          this.state.set('flat');
          return;
        }
        surface = created;
        remove = engine.fluidLoop().add({
          element: this.#host,
          draw: (seconds) => {
            if (!alive) {
              return;
            }
            const width = canvas.clientWidth;
            const height = canvas.clientHeight;
            const scale = Math.min(
              Math.min(devicePixelRatio, BACKDROP_MAX_PIXEL_RATIO),
              BACKDROP_MAX_SIDE / Math.max(width, height, 1),
            );
            const bufferWidth = Math.max(2, Math.round(width * scale));
            const bufferHeight = Math.max(2, Math.round(height * scale));
            if (canvas.width !== bufferWidth || canvas.height !== bufferHeight) {
              canvas.width = bufferWidth;
              canvas.height = bufferHeight;
            }
            created.draw(bufferWidth, bufferHeight, { seconds, edge: this.edge(), scale });
            this.state.set('live');
          },
        });
      },
      () => this.state.set('flat'),
    );
  }
}

@Component({
  selector: 'div[jr-fluid-halo]',
  template: '<canvas class="jr-fluid-halo__canvas"></canvas>',
  styleUrl: './fluid.css',
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class]': 'classes()',
    'aria-hidden': 'true',
    '[attr.data-fluid]': 'state()',
  },
})
export class JrFluidHalo {
  readonly animated = input(true, { transform: booleanAttribute });
  readonly contained = input(false, { transform: booleanAttribute });

  protected readonly state = signal<JrFluidState>('pending');
  protected readonly classes = computed(() =>
    this.contained() ? 'jr-fluid-halo jr-fluid-halo--contained' : 'jr-fluid-halo',
  );

  readonly #host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    afterRenderEffect((onCleanup) => {
      const animated = this.animated();
      const canvas = this.#host.querySelector('canvas')!;
      const context = animated ? canvas.getContext('2d') : null;
      if (!context) {
        this.state.set('flat');
        return;
      }
      let alive = true;
      let remove: (() => void) | undefined;
      let release: (() => void) | undefined;
      const stop = (): void => {
        alive = false;
        remove?.();
      };
      onCleanup(() => {
        stop();
        release?.();
      });
      loadEngine().then(
        (engine) => {
          if (!alive) {
            return;
          }
          release = engine.fluidAtlas().retain();
          remove = engine.fluidLoop().add({
            element: this.#host,
            draw: (seconds) => {
              if (!alive) {
                return;
              }
              const height = Math.min(
                engine.ATLAS_SIZE,
                Math.max(2, Math.round((HALO_WIDTH * innerHeight) / innerWidth)),
              );
              const source = engine.fluidAtlas().render(HALO_WIDTH, height, { seconds, light: true });
              if (!source) {
                this.state.set('flat');
                stop();
                return;
              }
              if (canvas.width !== HALO_WIDTH || canvas.height !== height) {
                canvas.width = HALO_WIDTH;
                canvas.height = height;
              }
              context.drawImage(source, 0, engine.ATLAS_SIZE - height, HALO_WIDTH, height, 0, 0, HALO_WIDTH, height);
              this.state.set('live');
            },
          });
        },
        () => this.state.set('flat'),
      );
    });
  }
}

@Component({
  selector: '[jr-fluid-text]',
  template: '<ng-content /><canvas aria-hidden="true" class="jr-fluid-text__canvas"></canvas>',
  styleUrl: './fluid.css',
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class]': 'classes()',
    '[attr.data-fluid]': 'state()',
  },
})
export class JrFluidText {
  readonly index = input(0, { transform: numberAttribute });

  protected readonly state = signal<JrFluidState>('pending');
  protected readonly classes = computed(() =>
    this.state() === 'live' ? 'jr-fluid-text jr-fluid-text--on' : 'jr-fluid-text',
  );

  readonly #host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  readonly #destroyRef = inject(DestroyRef);
  #scratch: Scratch | undefined;

  constructor() {
    afterNextRender(() => this.#start());
  }

  #start(): void {
    const canvas = this.#host.querySelector('canvas')!;
    const context = canvas.getContext('2d');
    if (!context) {
      this.state.set('flat');
      return;
    }
    let alive = true;
    let remove: (() => void) | undefined;
    let release: (() => void) | undefined;
    const stop = (): void => {
      alive = false;
      remove?.();
    };
    this.#destroyRef.onDestroy(() => {
      stop();
      release?.();
    });
    Promise.all([loadEngine(), document.fonts.ready]).then(
      ([engine]) => {
        if (!alive) {
          return;
        }
        release = engine.fluidAtlas().retain();
        remove = engine.fluidLoop().add({
          element: this.#host,
          draw: (seconds) => {
            if (!alive) {
              return;
            }
            if (this.#paint(engine, canvas, context, seconds)) {
              this.state.set('live');
            } else {
              this.state.set('flat');
              context.clearRect(0, 0, canvas.width, canvas.height);
              stop();
            }
          },
        });
      },
      () => this.state.set('flat'),
    );
  }

  #paint(engine: FluidEngine, canvas: HTMLCanvasElement, context: CanvasRenderingContext2D, seconds: number): boolean {
    const heading = this.#host;
    const source = engine.fluidAtlas().render(TEXT_SOURCE_WIDTH, TEXT_SOURCE_HEIGHT, { seconds });
    if (!source) {
      return false;
    }
    const rect = heading.getBoundingClientRect();
    const style = getComputedStyle(heading);
    const fontSize = parseFloat(style.fontSize);
    const ratio = Math.min(devicePixelRatio, TEXT_MAX_PIXEL_RATIO);
    const pad = fontSize * 0.2 * ratio;
    const width = Math.round(rect.width * ratio);
    const height = Math.round(rect.height * ratio + pad * 2);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    const blur = fontSize * ratio * TEXT_BLUR;
    const sourceX = (this.index() * 37) % 120;
    const sourceY = engine.ATLAS_SIZE - TEXT_SOURCE_HEIGHT;
    context.globalCompositeOperation = 'source-over';
    context.clearRect(0, 0, width, height);
    context.imageSmoothingQuality = 'high';
    if (Reflect.has(context, 'filter')) {
      context.filter = `blur(${blur}px)`;
      context.drawImage(
        source,
        sourceX,
        sourceY,
        TEXT_SOURCE_CROP_WIDTH,
        TEXT_SOURCE_HEIGHT,
        -3 * blur,
        -3 * blur,
        width + 6 * blur,
        height + 6 * blur,
      );
      context.filter = 'none';
    } else {
      const small = this.#small(
        Math.max(1, Math.round(width / SAFARI_BLUR_DIVISOR)),
        Math.max(1, Math.round(height / SAFARI_BLUR_DIVISOR)),
      );
      small.context.drawImage(
        source,
        sourceX,
        sourceY,
        TEXT_SOURCE_CROP_WIDTH,
        TEXT_SOURCE_HEIGHT,
        0,
        0,
        small.canvas.width,
        small.canvas.height,
      );
      context.drawImage(small.canvas, -3 * blur, -3 * blur, width + 6 * blur, height + 6 * blur);
    }

    context.globalCompositeOperation = 'destination-in';
    context.font = `${style.fontWeight} ${fontSize * ratio}px ${style.fontFamily}`;
    context.letterSpacing = `${(parseFloat(style.letterSpacing) || 0) * ratio}px`;
    context.textBaseline = 'alphabetic';
    const metrics = context.measureText('Hg');
    const y =
      pad +
      (rect.height * ratio - (metrics.fontBoundingBoxAscent + metrics.fontBoundingBoxDescent)) / 2 +
      metrics.fontBoundingBoxAscent;
    context.fillText(heading.textContent.trim(), 0, y);
    return true;
  }

  #small(width: number, height: number): Scratch {
    if (!this.#scratch) {
      const canvas = document.createElement('canvas');
      this.#scratch = { canvas, context: canvas.getContext('2d')! };
    }
    if (this.#scratch.canvas.width !== width || this.#scratch.canvas.height !== height) {
      this.#scratch.canvas.width = width;
      this.#scratch.canvas.height = height;
    }
    return this.#scratch;
  }
}
