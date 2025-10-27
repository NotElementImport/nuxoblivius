import { IChildPatch } from "../../domain/interface/IChildPatch.js";
import { IVNode } from "../../domain/interface/IVNode.js";
import { IVRenderFabric, IRenderNode } from "../../domain/interface/IVRenderFabric.js";
import { BasicChildPatch } from "../../infrastructure/childPatch/BasicChildPatch.js";
import { VNode } from "./VNode.js";
import { VText } from "./VText.js";

export class VFragment extends VNode {
  protected childPatcher!: IChildPatch;

  public constructor(private children: (IVNode | string)[]) {
    super();
  }

  private childrenToFlat(children: any[]): any[] {
    return BasicChildPatch.normalizeTree(children).map((node) => {
      if (typeof node !== "object") {
        return new VText(node);
      }
      return node;
    });
  }

  protected render(render: IVRenderFabric): IRenderNode {
    this.childPatcher = this.getDI().get(BasicChildPatch);
    this.children = this.childrenToFlat(this.children);

    const item = render.createFragment();
    this.childPatcher.update(this.context, item, [], this.children as any);
    return item;
  }

  protected patch(next: typeof this): void {
    next.children = this.childrenToFlat(next.children);

    this.childPatcher.update(this.context, this.cache, this.children as any, next.children as any);

    next.children = this.children;
    next.childPatcher = this.childPatcher;
  }
}
