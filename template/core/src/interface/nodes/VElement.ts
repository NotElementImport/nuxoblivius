import type { IChildPatch } from "../../domain/interface/IChildPatch.js";
import type { IPropPatch } from "../../domain/interface/IPropPatch.js";
import type { IVNode } from "../../domain/interface/IVNode.js";
import type { IVRenderFabric, IRenderNode } from "../../domain/interface/IVRenderFabric.js";
import { EventList } from "../../domain/valueObject/EventList.js";
import { BasicChildPatch } from "../../infrastructure/childPatch/BasicChildPatch.js";
import { ClientPropPatch } from "../../infrastructure/propPatch/ClientPropPatch.js";
import { VNode } from "./VNode.js";
import { VText } from "./VText.js";

export interface VElementConfig {
  children?: (IVNode | string)[];
};

export class VElement<T extends Record<string, any> = {}> extends VNode {
  protected children: IVNode[];
  protected options: Record<string, any>;
  protected eventList: EventList;

  protected childPatcher: IChildPatch;
  protected propPatcher: IPropPatch;

  public constructor(
    private readonly tag: string,
    props: VElementConfig & T
  ) {
    super();

    const { children, ...options } = props;
    this.options = options;
    this.children = children as any[];
  }

  private childrenToFlat(children: any[]): any[] {
    return BasicChildPatch.normalizeTree(children).map((node) => {
      if (typeof node !== "object") {
        return new VText(node);
      }
      return node;
    });
  }

  public patchProps(props: Record<string, any>) {
    this.propPatcher.update(this.cache, this.eventList, this.options, props);
  }

  protected render(render: IVRenderFabric): IRenderNode {
    const di = this.getDI();
    this.propPatcher = di.get(ClientPropPatch);
    this.childPatcher = di.get(BasicChildPatch);

    this.children = this.childrenToFlat(this.children);
    this.eventList = new EventList();

    const item = render.createElement(this.tag);

    this.propPatcher.update(item, this.eventList, {}, this.options);
    this.childPatcher.update(this.context, item, [], this.children);

    return item;
  }

  protected override patchReplaceCondition(next: IVNode): boolean {
    // @ts-ignore
    return super.patchReplaceCondition(next) && this.tag === next.tag;
  }

  protected patch(next: typeof this): void {
    next.children = this.childrenToFlat(next.children);

    this.propPatcher.update(this.cache, this.eventList, this.options, next.options);
    this.childPatcher.update(this.context, this.cache, this.children, next.children);

    next.options = this.options;
    next.children = this.children;

    next.eventList = this.eventList;
    next.propPatcher = this.propPatcher;
    next.childPatcher = this.childPatcher;
  }
}
