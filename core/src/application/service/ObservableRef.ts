import { IObservable } from "../../domain/interface/IObservable.js";
import { IObservableRef } from "../../domain/interface/IObservableRef.js";
import { Ref } from "../../domain/valueObject/Ref.js";

export interface IObservableRefConfig<T> {
  ref: Ref<T>;
  observable: IObservable<[value: T]>;
};

export class ObservableRef<T> implements IObservableRef<T> {
  protected readonly ref: Ref<T>;
  private readonly observable: IObservable<[value: T]>;

  public constructor(config: IObservableRefConfig<T>) {
    this.ref = config.ref;
    this.observable = config.observable;
  }

  public getObservable(): IObservable<[value: T]> {
    return this.observable;
  }

  public setValue(v: T, silent: boolean = false) {
    this.ref.setValue(v);

    if (!silent) {
      this.observable.notifyObservers(v);
    }
  }

  public getValue() {
    return this.ref.getValue();
  }
};
