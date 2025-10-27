import { IVNode } from "./IVNode.js";

export abstract class VNodeModule {
  public onMount(node: IVNode): void { }
  public onUnMount(node: IVNode): void { }
  public afterCreateWidget(node: IVNode): void { }
  public beforeCreateWidget(node: IVNode): void { }
  public onBuild(node: IVNode): void { }
  public onPatch(current: IVNode, next: IVNode): void { }
};
