import type {
  IRenderNode,
  IVRenderFabric,
} from "@nuxoblivius/v-dom/interface/IVFabricRender";
import type { VElement } from "@nuxoblivius/v-dom/VElement";
import { VNode } from "@nuxoblivius/v-dom/VNode";

export abstract class BaseWidget<T> extends VNode {
  private mainContainer!: VElement;
  private memoContainer: Map<string, VElement>;
  private next?: this;

  public constructor(protected readonly options: T) {
    super();
  }

  protected pushSafe(array: any[], value: unknown): void {
    if (value) {
      array.push(value);
    }
  }

  protected memo<K extends keyof T>(
    key: K,
    handle: (value: T[K]) => VElement,
  ): VElement | undefined {
    if (this.next?.options?.[key] == null) {
      return undefined;
    }

    const isOptionChange =
      this.next?.options?.[key] != this.options[key] || this.next == this;

    if (isOptionChange) {
      this.memoContainer.set(key as string, handle(this.next?.options?.[key]));
    }

    return this.memoContainer.get(key as string);
  }

  protected asSlot(content: unknown): VNode[] {
    return Array.isArray(content) ? content : [content as any];
  }

  protected abstract drawContent(next: T, prev?: T): VElement;

  protected patch(next: this): void {
    next.next = this;
    next.memoContainer = this.memoContainer;

    next.mainContainer = this.mainContainer;
    next.mainContainer.update(
      this.context,
      next.drawContent(next.options, this.options),
    );

    next.next = undefined;
    this.next = undefined;
  }

  protected render(_: IVRenderFabric): IRenderNode {
    this.next = this;
    this.memoContainer = new Map();
    this.mainContainer = this.drawContent(this.options);
    this.next = undefined;
    return this.mainContainer.update(this.context);
  }
}
