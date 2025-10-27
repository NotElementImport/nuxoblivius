import type { Context } from "../valueObject/Context.js";
import type { IRenderNode } from "./IVRenderFabric.js";

export interface IVNode {
  update(context: Context, next?: IVNode): IRenderNode;
};
