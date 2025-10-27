import { ObservableRef } from "@nuxoblivius/core/ObservableRef";

export class ReactiveService<T> {
  private static findMode: boolean = false;
  public static findedReactive: ReactiveService<any>[] = [];

  public constructor(
    private readonly ref: ObservableRef<T>
  ) { }

  public set(value: T | ((value: T) => T)) {
    var oldValue = this.ref.getValue();

    if (typeof value === "function") {
      value = (value as Function)(oldValue);
    }

    if (oldValue == value) {
      return;
    }

    this.ref.setValue(value as T);
  }

  public get() {
    var refValue = this.ref.getValue();

    if (ReactiveService.findMode) {
      if (!ReactiveService.findedReactive.includes(this)) {
        ReactiveService.findedReactive.push(this);
      }
    }

    return refValue;
  }

  public getObservable() {
    return this.ref.getObservable();
  }

  public findReactive(handle: () => any): ReactiveService<any>[] {
    ReactiveService.findedReactive = [];
    ReactiveService.findMode = true;

    handle();

    const list = ReactiveService.findedReactive;
    ReactiveService.findMode = false;

    return list;
  }

  public isReactive(handle: () => any) {
    const list = this.findReactive(handle);
    return list.length > 0;
  }
};
