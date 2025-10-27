import { IVNode } from "../../domain/interface/IVNode.js";
import { IVRenderFabric, IRenderNode } from "../../domain/interface/IVRenderFabric.js";
import { VNode } from "./VNode.js";
import { LifecycleCollector } from "../../domain/valueObject/LifecycleCollector.js";
import { IScoped } from "../../domain/interface/IScoped.js";
import { IWidgetScope } from "../../domain/interface/IWidgetScope.js";

export abstract class Widget extends VNode {
  private _onUnMountCollector = new LifecycleCollector();
  private _updateStateStamp?: number;

  protected cachedBuild: IVNode;

  protected abstract build(): IVNode;
  protected onMount(): void { }
  protected onBeforeMount(): void { }
  protected onUnMount(): void { }

  protected mount(_: IVRenderFabric): IRenderNode {
    for (const [_, item] of this.memoProperties()) {
      item.init();

      if (item instanceof IWidgetScope) {
        this._onUnMountCollector.register(
          // @ts-ignore
          item.widgetConnect(() => this.setState())
        );
      }
    }

    this.cachedBuild = this.runBuild();
    const _render = this.cachedBuild.update(this.context);
    this.getModules().onMount(this);
    this.onMount();
    return _render;
  }

  protected runBuild() {
    const response = this.build()
    this.getModules().onBuild(this);
    return response;
  }

  protected *memoProperties() {
    for (var prop of Object.getOwnPropertyNames(this)) {
      const value = (this as any)[prop];

      if (value instanceof IScoped) {
        yield [prop, value] as [string, IScoped];
      }
    }
  }

  protected override unMountPatch(): void {
    this._onUnMountCollector.commit().clear();
    if (this._updateStateStamp) {
      clearTimeout(this._updateStateStamp);
    }

    for (const [_, memoValue] of this.memoProperties()) {
      memoValue.destroy();
    }

    this.getModules().onUnMount(this);
    this.onUnMount();
  }

  protected render(render: IVRenderFabric): IRenderNode {
    this.onBeforeMount();
    return this.mount(render);
  }

  protected patch(next: typeof this): void {
    this._onUnMountCollector.commit().clear();

    for (const [prop, item] of this.memoProperties()) {
      (next as any)[prop] = (this as any)[prop];

      if (item instanceof IWidgetScope) {
        next._onUnMountCollector.register(
          // @ts-ignore
          item.widgetConnect(() => this.setState())
        );
      }
    }

    var build = next.runBuild();
    this.cachedBuild.update(this.context, build);
    next.cachedBuild = build;
  }

  public setState(callback: () => void = () => { }): void {
    if (typeof document !== "undefined") {
      if (this._updateStateStamp) {
        clearTimeout(this._updateStateStamp);
      }

      setTimeout(() => {
        callback();
        this.patch(this);
      }, 10);
      return;
    }

    callback();
    this.patch(this);
  }

  protected asSlot(prop: string | IVNode | (IVNode | string)[]): IVNode[] {
    // @ts-ignore
    return Array.isArray(prop) ? prop : [prop] as any;
  }
};
