import { type FluidFrame, type FluidSurface, createFluidSurface } from './surface';

export const ATLAS_SIZE = 512;

export class FluidAtlas {
  #canvas: HTMLCanvasElement | undefined;
  #surface: FluidSurface | undefined;
  #lost = false;
  #users = 0;

  retain(): () => void {
    this.#users += 1;
    let released = false;
    return () => {
      if (released) {
        return;
      }
      released = true;
      this.#users -= 1;
      if (this.#users === 0) {
        this.#dispose();
      }
    };
  }

  render(width: number, height: number, frame: FluidFrame): HTMLCanvasElement | undefined {
    if (this.#lost) {
      return undefined;
    }
    if (!this.#canvas) {
      const canvas = document.createElement('canvas');
      canvas.width = ATLAS_SIZE;
      canvas.height = ATLAS_SIZE;
      this.#canvas = canvas;
      this.#surface = createFluidSurface(canvas, () => {
        this.#lost = true;
      });
    }
    if (!this.#surface) {
      return undefined;
    }
    this.#surface.draw(width, height, frame);
    return this.#canvas;
  }

  #dispose(): void {
    this.#surface?.dispose();
    this.#canvas = undefined;
    this.#surface = undefined;
    this.#lost = false;
  }
}

let shared: FluidAtlas | undefined;

export const fluidAtlas = (): FluidAtlas => (shared ??= new FluidAtlas());
