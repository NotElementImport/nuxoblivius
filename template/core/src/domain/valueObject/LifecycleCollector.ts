export class LifecycleCollector {
  private _handlers: Set<Function> = new Set();

  public register(handle: Function): this {
    this.registerWithRedo(handle);
    return this;
  }

  public registerWithRedo(handle: Function): (() => void) {
    this._handlers.add(handle);
    return () => this._handlers.delete(handle);
  }

  public commit(): this {
    for (const callback of this._handlers.values()) {
      callback();
    }
    return this;
  }

  public clear(): void {
    this._handlers.clear();
  }
}
