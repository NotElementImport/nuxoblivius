import { IVRenderFabric, IRenderNode, ISimpleRenderNode } from "@nuxoblivius/v-dom/interface/IVFabricRender";

export class NodeRender implements IVRenderFabric {
  public createTextElement(text: string): ISimpleRenderNode {
    return document.createTextNode(text);
  }

  public createElement(name: string): IRenderNode {
    return document.createElement(name) as any;
  }

  public createFragment(): IRenderNode {
    return document.createDocumentFragment() as any;
  }

  public createComponent(name: string): IRenderNode {
    return this.createFragment();
  }
}
