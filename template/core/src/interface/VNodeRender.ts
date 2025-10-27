import { NodeModulesService } from "../application/service/NodeModulesService.js";
import { IDIContainer } from "../domain/interface/IDIContainer.js";
import type { VNodeModule } from "../domain/interface/INodeModule.js";
import type { IVNode } from "../domain/interface/IVNode.js";
import type { IVRenderFabric } from "../domain/interface/IVRenderFabric.js";
import { Context } from "../domain/valueObject/Context.js";
import { BasicChildPatch } from "../infrastructure/childPatch/BasicChildPatch.js";
import { BasicDIContainer } from "../infrastructure/container/BasicDIContainer.js";
import { ClientPropPatch } from "../infrastructure/propPatch/ClientPropPatch.js";

export interface VNodeRenderConfig {
  node: IVNode,
  method: IVRenderFabric,
  modules?: VNodeModule[],
  di?: IDIContainer
};

export class VNodeRender {
  private readonly node: IVNode;
  private readonly context: Context;

  private isHasRender: boolean = false;
  private setupHandle: (context: Context) => void = () => { };

  public constructor(config: VNodeRenderConfig) {
    this.context = new Context({
      modules: new NodeModulesService(config.modules ?? []),
      renderer: config.method,
      di: config.di ?? new BasicDIContainer()
    });

    this.context.getDI().set(BasicChildPatch, new BasicChildPatch());
    this.context.getDI().set(ClientPropPatch, new ClientPropPatch());

    this.node = config.node;
  }

  public onSetup(handle: (context: Context) => void): this {
    this.setupHandle = handle;
    return this;
  }

  public render(el?: HTMLElement) {
    if (this.isHasRender) {
      return;
    }
    this.isHasRender = true;

    this.setupHandle(this.context);
    const response = this.node.update(this.context);

    if (!el) {
      return;
    }

    el.appendChild(
      response as any
    );
  }
};
