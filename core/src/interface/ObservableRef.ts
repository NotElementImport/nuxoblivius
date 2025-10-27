import { DeepObservableRef } from "../application/service/DeepObservableRef.js";
import { ObservableRef as _ObservableRef } from "../application/service/ObservableRef.js";
import { IObservable } from "../domain/interface/IObservable.js";
import type { IObservableRef } from "../domain/interface/IObservableRef.js";
import { Ref } from "../domain/valueObject/Ref.js";
import { Observable } from "../infrastructure/Utils/Observable.js";

export interface IObservableRefConfig {
  shallow?: boolean;
};

export class ObservableRef<T> {
  private observableStrategy: IObservableRef<T>;
  private readonly ref: Ref<T>;
  private readonly observable: IObservable<[value: T]>;

  public constructor(value: T | Ref<T>, config: IObservableRefConfig) {
    if (value && value instanceof Ref) {
      this.ref = value;
    }
    else {
      this.ref = new Ref<T>(
        () => value as T,
        (newValue) => value = newValue
      );
    }

    this.observable = new Observable();
    this.setShallow(config.shallow ?? false);
  }

  public getValue(): T {
    return this.observableStrategy.getValue();
  }

  public setValue(value: T, options: { silent?: boolean } = {}) {
    this.observableStrategy.setValue(value, options.silent ?? false);
  }

  public getObservable() {
    return this.observable;
  }

  public setShallow(value: boolean) {
    if (value) {
      this.observableStrategy = new _ObservableRef({
        ref: this.ref,
        observable: this.observable
      });
    }
    else {
      this.observableStrategy = new DeepObservableRef({
        ref: this.ref,
        observable: this.observable
      })
    }
  }
};
