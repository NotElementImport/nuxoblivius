import type { IDIContainer } from "../interface/IDIContainer.js";
import type { VNodeModule } from "../interface/INodeModule.js";
import type { IVRenderFabric } from "../interface/IVRenderFabric.js";

export interface IContextOptions {
  readonly di: IDIContainer;
  readonly renderer: IVRenderFabric;
  readonly modules: VNodeModule;
}

export class Context {
  public constructor(
    private readonly options: IContextOptions
  ) { }

  public getDI(): IDIContainer {
    return this.options.di;
  }

  public getRenderer(): IVRenderFabric {
    return this.options.renderer;
  }

  public getModules(): VNodeModule {
    return this.options.modules;
  }
};
