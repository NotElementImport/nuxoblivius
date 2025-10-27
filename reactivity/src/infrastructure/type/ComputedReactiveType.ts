import { ReactiveService } from "../../application/service/ReactiveService.js";
import type { IReactiveType } from "../../domain/interface/IReactiveType.js";

export class ComputedReactiveType<T> implements IReactiveType<T> {
  private firstLaunch: boolean = true;
  private cleanMap: Function[] = [];

  public constructor(
    private readonly handle: () => T,
    private readonly reactive: ReactiveService<T>
  ) { }

  private recalculate() {
    let response: T;

    if (this.firstLaunch) {
      const items = this.reactive.findReactive(() => {
        response = this.handle();
      });

      for (const item of items) {
        this.cleanMap.push(
          item.getObservable().addObserver(() => {
            this.recalculate();
          })
        );
      }
    }
    else {
      response = this.handle();
    }

    this.reactive.set(response);
  }

  public get(): T {
    if (this.firstLaunch) {
      this.recalculate();
      this.firstLaunch = false;
    }

    return this.reactive.get();
  }

  public set(value: T | ((value: T) => T)): void {
    throw new Error("Computed cannot be writable");
  }

  public clean(): void {
    for (const cleanMethod of this.cleanMap) {
      cleanMethod();
    }
  }
};
