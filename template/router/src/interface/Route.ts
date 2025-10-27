import { IRenderNode, IVRenderFabric } from "@nuxoblivius/v-dom/interface/IVFabricRender";
import { IVNode } from "@nuxoblivius/v-dom/interface/VNode";
import { VNodeModule } from "@nuxoblivius/v-dom/interface/VNodeModule";
import { VNode } from "@nuxoblivius/v-dom/VNode";

type ParamsBuilder = Record<string, unknown> | (() => Record<string, unknown>);

interface IRouteOption {
  path: string;
  params: ParamsBuilder;
  node: VNode;
  keepAlive?: boolean;
  immidiate?: boolean;
};

export class Route {
  private readonly _path: string;
  private readonly _params: ParamsBuilder;
  private readonly _node: VNode;
  private readonly _keepAlive: boolean;
  private readonly _immidiate: boolean;

  public constructor(options: IRouteOption) {
    this._path = options.path;
    this._params = options.params;
    this._node = options.node;
    this._keepAlive = options.keepAlive ?? false;
    this._immidiate = options.immidiate ?? false;
  }

  public getPath(): string {
    return this._path;
  }

  public getParams<T extends Record<string, unknown>>(): T {
    if (typeof this._params === "function") {
      return this._params() as T;
    }
    return this._params as T;
  }

  public getNode(): VNode {
    return this._node;
  }

  public isKeepAlive(): boolean {
    return this._keepAlive;
  }

  public isImmidiate(): boolean {
    return this._immidiate;
  }
}
