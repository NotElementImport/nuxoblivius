import { IVNode } from "../../domain/interface/IVNode.js";
import { VNode } from "./VNode.js";
import { Widget } from "./Widget.js";

interface VFormOptions {
  children: IVNode;
}

export class VForm extends Widget {
  public constructor(private readonly options: VFormOptions) {
    super();
  }

  private inspectChildren(children: IVNode) {
  }

  protected build(): IVNode {
    if (typeof document !== "undefined") {
      this.inspectChildren(this.options.children);
    }

    return this.options.children;
  }
}

