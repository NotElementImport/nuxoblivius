import { ObservableRef } from "@nuxoblivius/core/ObservableRef";
import type { IReactiveType } from "../domain/interface/IReactiveType.js";
import { ReactiveService } from "../application/service/ReactiveService.js";
import { DataReactiveType } from "../infrastructure/type/DataReactiveType.js";
import { ComputedReactiveType } from "../infrastructure/type/ComputedReactiveType.js";

export interface IReactiveConfig<T> {
  value?: T;
  method?: IReactiveType<T>;
  shallow?: boolean;
};

export type GetType<T> =
  T extends Reactive<infer P>
  ? P : (T extends ReactiveService<infer P> ? P : T);

export class Reactive<T> {
  private static __cachedService = new ReactiveService(new ObservableRef(0, { shallow: true }));

  public static value<T>(value: T) {
    let service = new ReactiveService(
      new ObservableRef(value, {})
    );

    return new Reactive<T>(
      service,
      new DataReactiveType(service)
    );
  }

  public static shallowValue<T>(value: T) {
    let service = new ReactiveService(
      new ObservableRef(value, { shallow: true })
    );

    return new Reactive<T>(
      service,
      new DataReactiveType(service)
    );
  }

  public static computed<T>(handle: () => T) {
    let service = new ReactiveService(
      new ObservableRef<T>(null, { shallow: true })
    );

    return new Reactive<T>(
      service,
      new ComputedReactiveType(handle, service)
    );
  }

  public static watch<T extends unknown>(item: any | Reactive<T> | (() => T), handle: (value: T) => void): Function {
    if (typeof item === "function") {
      const list = this.__cachedService.findReactive(item);

      if (list.length != 1) {
        // @ts-ignore
        return () => void 0;
      }

      item = list[0];
    }

    if (item && (item instanceof Reactive || item instanceof ReactiveService)) {
      return item.getObservable().addObserver((value) => handle(value));
    }

    // @ts-ignore
    return () => void 0;
  }

  public static apply<T extends unknown>(item: T | (() => T), handle: (value: GetType<T>) => GetType<T>): GetType<T> {
    if (typeof item === "function") {
      const list = this.__cachedService.findReactive(() => {
        (item as Function)();
      });

      if (list.length > 0) {
        list[0].set(
          handle(list[0].get())
        );
        return list[0].get();
      }
    }

    if (item instanceof Reactive || item instanceof ReactiveService) {
      item.set(
        handle(item.get())
      );
      return item.get();
    }
    else {
      return handle(item as GetType<T>) as GetType<T>;
    }
  }

  public constructor(
    private readonly reactive: ReactiveService<T>,
    private readonly method: IReactiveType<T>
  ) {
  }

  public getObservable() {
    return this.reactive.getObservable();
  }

  public set(value: T | ((value: T) => T)): void {
    this.method.set(value);
  }

  public get(): T {
    return this.method.get();
  }

  public toString(): string {
    return `${this.get()}`;
  }

  public valueOf(): T {
    return this.get();
  }

  public destroy(): void {
    this.getObservable().clearObservers();
    this.method.clean();
  }
};
