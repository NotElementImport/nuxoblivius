import { Property } from "./Property.js";

interface ReadonlyComputed<T> extends Property<T> {
  /** @deprecated Throw Error **/
  set(): void;
}

export class Computed<T> extends Property<T> {
  private _getter?: () => T;
  private _setter?: (value: T) => void;
  private _lazy: boolean = false;

  private _isNeedUpdate: boolean = true;
  private _unListenCallbacks: Function[] = [];

  public static greedy<T>(handle: () => T, members: (Property<any>)[]): ReadonlyComputed<T> {
    const instance = new Computed<T>(members);
    instance._getter = handle;
    return instance as any;
  }

  public static lazy<T>(handle: () => T, members: (Property<any>)[]): ReadonlyComputed<T> {
    const instance = this.greedy(handle, members) as any as Computed<T>;
    instance._lazy = true;
    return instance as any;
  }

  public static writable<T>(options: { get: () => T, set: (value: T) => void | T }): Computed<T> {
    const instance = new Computed<T>([]);
    instance._getter = options.get;
    instance._setter = options.set;
    return instance;
  }

  private constructor(
    private readonly members: (Property<any>)[]
  ) { super(); }

  private computeCurrentValue(): T {
    if (!this._isNeedUpdate) {
      return super.get();
    }

    this._isNeedUpdate = false;

    if (this._getter) {
      super.set(this._getter());
    }

    return super.get();
  }

  private greedyComputeCurrentValue() {
    if (!this._lazy) {
      this.computeCurrentValue();
    }
  }

  public override init(): void {
    super.init();
    this._isNeedUpdate = true;

    for (const member of this.members) {
      this._unListenCallbacks.push(
        member.watch(() => {
          this._isNeedUpdate = true;
          this.greedyComputeCurrentValue();
        })
      );
    }

    this.greedyComputeCurrentValue();
  }

  public override set(value: T | ((value: T) => T)) {
    if (!this._setter) {
      throw new Error("Computed has not provider for `set()`");
    }

    if (typeof value === "function") {
      // @ts-ignore
      value = value(this._currentValue);
    }

    this._isNeedUpdate = true;
    this._setter(value as T);
    this.greedyComputeCurrentValue();
  }

  public override get(): T {
    return this.computeCurrentValue();
  }

  public override destroy(): void {
    super.destroy();

    for (const callback of this._unListenCallbacks) {
      callback();
    }
  }
};
