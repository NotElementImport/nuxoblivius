import { IVRenderFabric, IRenderNode } from "@nuxoblivius/v-dom/interface/IVFabricRender";
import { IVNode } from "@nuxoblivius/v-dom/interface/VNode";
import { VNode } from "@nuxoblivius/v-dom/VNode"

interface IRouteViewOptions {
  routes: any[];
};

export class VRouteView extends VNode {
  public constructor(private readonly options: IRouteViewOptions) { super(); }

  protected render(render: IVRenderFabric): IRenderNode {
    throw new Error("Method not implemented.");
  }

  protected patch(render: IVRenderFabric, next: IVNode): void {
    throw new Error("Method not implemented.");
  }
};
