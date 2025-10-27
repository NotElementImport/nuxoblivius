import type { IChildPatch } from "../../domain/interface/IChildPatch.js";
import type { IVNode } from "../../domain/interface/IVNode.js";
import type { IRenderNode } from "../../domain/interface/IVRenderFabric.js";
import type { Context } from "../../domain/valueObject/Context.js";

export class BasicChildPatch implements IChildPatch {
  public static normalizeTree(children: (IVNode | IVNode[])[]): IVNode[] {
    const result: IVNode[] = [];

    for (const child of children) {
      if (Array.isArray(child)) {
        result.push(...this.normalizeTree(child));
      } else if (child !== null && child !== undefined) {
        result.push(child);
      }
    }

    return result;
  }

  public update(context: Context, item: IRenderNode, oldChilds: IVNode[], newChilds: IVNode[]): void {
    const max = Math.max(
      oldChilds.length,
      newChilds.length
    );

    for (let i = 0; i < max; i++) {
      const oldChild = oldChilds[i];
      const newChild = newChilds[i];
      const domNode = item.childNodes[i];

      if (!oldChild && newChild) {
        item.appendChild(newChild.update(context));
        oldChilds.push(newChild);
      } else if (oldChild && !newChild) {
        if (domNode) {
          item.removeChild(domNode);
          oldChilds.pop();
        }
      } else if (oldChild && newChild) {
        oldChild.update(context, newChild);
        oldChilds[i] = newChild;
      }
    }
  }
}
