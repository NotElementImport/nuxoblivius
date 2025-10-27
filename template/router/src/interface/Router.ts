import { IVRenderFabric } from "@nuxoblivius/v-dom/interface/IVFabricRender";

interface IGoToRoute {
  path?: string;
  query?: Record<string, unknown>;
  params?: Record<string, unknown>;
};

export class Router {
  private _cachedRenderer!: IVRenderFabric;

  public constructor() { }

  // Lifetime handles:

  public init(renderer: IVRenderFabric): void {
    this._cachedRenderer = renderer;
  }

  public destroy(): void {

  }

  // Controller handles:

  public goTo(route: string | IGoToRoute): void {

  }
}
