export type FluidLayer = {
  readonly element: Element;
  draw(seconds: number): void;
};

const START_SECONDS = 40;
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

export class FluidLoop {
  still = false;

  readonly #layers = new Set<FluidLayer>();
  readonly #visible = new Set<Element>();
  #observer: IntersectionObserver | undefined;
  #media: MediaQueryList | undefined;
  #frame = 0;
  #started = false;

  add(layer: FluidLayer): () => void {
    this.#start();
    const observed = this.#uses(layer.element);
    this.#layers.add(layer);
    if (!observed) {
      this.#observer!.observe(layer.element);
    }
    this.#sync();
    return () => {
      if (!this.#layers.delete(layer)) {
        return;
      }
      if (!this.#uses(layer.element)) {
        this.#visible.delete(layer.element);
        this.#observer?.unobserve(layer.element);
      }
      if (this.#layers.size === 0) {
        this.#stop();
      } else if (!this.still) {
        this.#sync();
      }
    };
  }

  readonly #onResize = (): void => this.#schedule();

  readonly #onVisibility = (): void => this.#sync();

  readonly #onMotionChange = (event: { matches: boolean }): void => {
    this.still = event.matches;
    this.#cancel();
    if (this.still) {
      window.addEventListener('resize', this.#onResize);
    } else {
      window.removeEventListener('resize', this.#onResize);
    }
    this.#sync();
  };

  #start(): void {
    if (this.#started) {
      return;
    }
    this.#started = true;
    this.#media = matchMedia(REDUCED_MOTION);
    this.still = this.#media.matches;
    this.#observer = new IntersectionObserver((entries) => {
      const relevant = entries.filter(({ target }) => this.#uses(target));
      if (relevant.length === 0) {
        return;
      }
      for (const { target, isIntersecting } of relevant) {
        if (isIntersecting) {
          this.#visible.add(target);
        } else {
          this.#visible.delete(target);
        }
      }
      this.#sync();
    });
    this.#media.addEventListener('change', this.#onMotionChange);
    document.addEventListener('visibilitychange', this.#onVisibility);
    if (this.still) {
      window.addEventListener('resize', this.#onResize);
    }
  }

  #sync(): void {
    if (!this.#started) {
      return;
    }
    if (this.still) {
      this.#schedule();
      return;
    }
    if (!document.hidden && this.#visible.size > 0) {
      this.#frame ||= requestAnimationFrame(this.#tick);
    } else {
      this.#cancel();
    }
  }

  #schedule(): void {
    if (!this.#frame) {
      this.#frame = requestAnimationFrame(() => {
        this.#frame = 0;
        this.#drawVisible(START_SECONDS);
      });
    }
  }

  #cancel(): void {
    if (this.#frame) {
      cancelAnimationFrame(this.#frame);
      this.#frame = 0;
    }
  }

  readonly #tick = (ms: number): void => {
    this.#frame = requestAnimationFrame(this.#tick);
    this.#drawVisible(START_SECONDS + ms / 1000);
  };

  #drawVisible(seconds: number): void {
    if (document.hidden) {
      return;
    }
    for (const layer of this.#layers) {
      if (this.#visible.has(layer.element)) {
        layer.draw(seconds);
      }
    }
  }

  #uses(element: Element): boolean {
    return [...this.#layers].some((layer) => layer.element === element);
  }

  #stop(): void {
    if (!this.#started) {
      return;
    }
    this.#started = false;
    this.#cancel();
    this.#visible.clear();
    this.#observer!.disconnect();
    this.#observer = undefined;
    this.#media!.removeEventListener('change', this.#onMotionChange);
    this.#media = undefined;
    window.removeEventListener('resize', this.#onResize);
    document.removeEventListener('visibilitychange', this.#onVisibility);
  }
}

let shared: FluidLoop | undefined;

export const fluidLoop = (): FluidLoop => (shared ??= new FluidLoop());
