import type { Context } from "../valueObject/Context.js";
import type { IVNode } from "./IVNode.js";
import type { IRenderNode } from "./IVRenderFabric.js";

export interface IChildPatch {
  update(context: Context, item: IRenderNode, oldChilds: IVNode[], newChilds: IVNode[]): void;
};
