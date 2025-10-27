import { ReactiveService } from "../../application/service/ReactiveService.js";
import type { IReactiveType } from "../../domain/interface/IReactiveType.js";

export class DataReactiveType<T> implements IReactiveType<T> {
  public constructor(
    private readonly reactive: ReactiveService<T>
  ) { }

  public get(): T {
    return this.reactive.get();
  }

  public set(value: T | ((value: T) => T)): void {
    this.reactive.set(value);
  }

  public clean(): void { }
};
