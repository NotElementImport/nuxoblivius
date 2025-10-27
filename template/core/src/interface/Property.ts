import { IScoped } from "../domain/interface/IScoped.js";

export class Property<T> extends IScoped {
  protected currentValue: T;
  protected listiners: Set<((value: T) => void)> = new Set();

  public constructor(defaultValue: T = undefined) {
    super();
    this.currentValue = defaultValue;
  }

  protected notiftyListiners(value: T): void {
    for (const callback of this.listiners.values()) {
      callback(value);
    }
  }

  public watch(callback: (value: T) => void): () => void {
    this.listiners.add(callback);
    return () => this.listiners.delete(callback);
  }

  public set(value: T | ((value: T) => T)): void {
    if (typeof value === "function") {
      // @ts-ignore
      value = value();
    }

    if (this.currentValue != value) {
      // @ts-ignore
      this.currentValue = value;
      this.notiftyListiners(this.currentValue);
    }
  }

  public get(): T {
    return this.currentValue;
  }

  public toString(): string {
    return `${this.valueOf()}`;
  }

  public valueOf(): T {
    return this.get();
  }

  public init(): void { }

  public destroy(): void {
    this.listiners.clear();
    this.currentValue = undefined;
  }
};
