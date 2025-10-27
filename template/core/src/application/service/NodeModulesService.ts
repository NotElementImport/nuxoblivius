import type { VNodeModule } from "../../domain/interface/INodeModule.js";
import type { IVNode } from "../../domain/interface/IVNode.js";

export class NodeModulesService {
  public constructor(
    private readonly modules: VNodeModule[]
  ) { }

  public onMount(node: IVNode): void {
    for (const mod of this.modules) {
      mod.onMount(node);
    }
  }

  public onUnMount(node: IVNode): void {
    for (const mod of this.modules) {
      mod.onUnMount(node);
    }
  }

  public afterCreateWidget(node: IVNode): void {
    for (const mod of this.modules) {
      mod.afterCreateWidget(node);
    }
  }

  public beforeCreateWidget(node: IVNode): void {
    for (const mod of this.modules) {
      mod.beforeCreateWidget(node);
    }
  }

  public onBuild(node: IVNode): void {
    for (const mod of this.modules) {
      mod.onBuild(node);
    }
  }

  public onPatch(current: IVNode, next: IVNode): void {
    for (const mod of this.modules) {
      mod.onPatch(current, next);
    }
  }
};
