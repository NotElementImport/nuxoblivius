import type { IDIContainer } from "../../domain/interface/IDIContainer.js";
import type { VNodeModule } from "../../domain/interface/INodeModule.js";
import type { IVNode } from "../../domain/interface/IVNode.js";
import type { IRenderNode, IVRenderFabric } from "../../domain/interface/IVRenderFabric.js";
import type { Context } from "../../domain/valueObject/Context.js";

export abstract class VNode implements IVNode {
  protected context: Context;

  protected cache?: IRenderNode;
  private _mounted: boolean = false;

  public isCreated(): this is typeof this & { getCached(): IRenderNode } {
    return !!this.cache;
  }

  public isMounted(): boolean {
    return this._mounted;
  }

  public getCache(): IRenderNode | undefined {
    return this.cache;
  }

  public update(context: Context, next?: IVNode): IRenderNode {
    this.context = context;
    const modules = context.getModules();

    if (!this.isCreated()) {
      this._mounted = true;
      modules.beforeCreateWidget(this);
      this.cache = this.render(context.getRenderer());
      modules.afterCreateWidget(this);
      return this.cache;
    }
    else {
      this._mounted = true;
      this._innerPatch(next);
      return this.cache;
    }
  }

  protected getDI(): IDIContainer {
    return this.context.getDI();
  }

  protected getModules(): VNodeModule {
    return this.context.getModules();
  }

  private _innerPatch(next?: IVNode): void {
    if (next && !(this.patchReplaceCondition(next))) {
      if (this.isMounted() && this.cache.parentNode) {
        this._mounted = false;
        const newDom = next.update(this.context);
        this.cache.parentNode.replaceChild(newDom, this.cache);
        // @ts-ignore
        next.cache = newDom;
      }

      this.unMountPatch();
      return;
    }

    if (next) {
      // @ts-ignore
      next.context = this.context;

      this.patch(next as typeof this);

      // @ts-ignore
      next.cache = this.cache;
    }
  }

  protected patchReplaceCondition(next: IVNode): boolean {
    return this instanceof next.constructor;
  }

  protected abstract render(render: IVRenderFabric): IRenderNode;
  protected abstract patch(next: typeof this): void;
  protected unMountPatch(): void { }
};
