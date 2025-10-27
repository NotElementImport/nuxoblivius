import { IScoped } from "./IScoped.js";

export abstract class IWidgetScope extends IScoped {
  private _widgetStateHandle: Set<Function> = new Set();
  private _toUnMount: Set<Function> = new Set();
  private _toMount: Set<Function> = new Set();
  private _isMounted: boolean = false;

  private widgetConnect(handle: () => void): Function {
    this._widgetStateHandle.add(handle);
    return () => {
      this._widgetStateHandle.delete(handle);
    };
  }

  protected toMount(handle: () => void): void {
    if (!this._isMounted) {
      this._toMount.add(handle);
      return;
    }
    handle();
  }

  protected toUnMount(handle: () => void): void {
    this._toUnMount.add(handle);
  }

  public init(): void {
    if (!this._isMounted) {
      this._toMount.forEach((callback) => callback());
      this._toMount.clear();
      this._isMounted = true;

      for (const propName of Object.getOwnPropertyNames(this)) {
        // @ts-ignore
        const item = this[propName];

        if (item instanceof IScoped) {
          this.with(item);
        }
      }
    }
  }

  public destroy(): void {
    if (this._isMounted) {
      this._widgetStateHandle.clear();
      this._toMount.clear();
      this._toUnMount.forEach((callback) => callback());
      this._toUnMount.clear();
      this._isMounted = false;
    }
  }

  protected setState(handle?: () => void): void {
    handle?.();
    for (const callback of this._widgetStateHandle.values()) {
      callback();
    }
  }

  protected with(item: IScoped): Function {
    let callbackToCancel: Function[] = [];

    if (item instanceof IWidgetScope) {
      const connectHandle = item.widgetConnect(() => this.setState());
      this._toUnMount.add(connectHandle);
      callbackToCancel.push(() => {
        this._toUnMount.delete(connectHandle);
        connectHandle();
      });
    } else {
      const destroyHandle = () => item.destroy();
      this._toUnMount.add(destroyHandle);
      callbackToCancel.push(() => this._toUnMount.delete(destroyHandle));
    }

    if (this._isMounted) {
      item.init();
    } else {
      const initHandle = () => item.init();
      this._toMount.add(initHandle);
      callbackToCancel.push(() => this._toMount.delete(initHandle));
    }

    return () => {
      callbackToCancel.forEach((callback) => callback());
    };
  }

  protected isMounted(): boolean {
    return this._isMounted;
  }
}
