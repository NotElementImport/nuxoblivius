import { IVNode } from "../../domain/interface/IVNode.js";
import { IVRenderFabric, IRenderNode } from "../../domain/interface/IVRenderFabric.js";
import { VNode } from "./VNode.js";

export class VText extends VNode {
  public constructor(private text: unknown) {
    super();
  }

  protected override patchReplaceCondition(next: IVNode): boolean {
    // @ts-ignore
    return super.patchReplaceCondition(next);
  }

  protected render(render: IVRenderFabric): IRenderNode {
    return render.createTextElement(`${this.text}`) as IRenderNode;
  }

  protected patch(__: typeof this): void {
    // @ts-ignore
    this.cache.nodeValue = __.text as string;
  }
}
