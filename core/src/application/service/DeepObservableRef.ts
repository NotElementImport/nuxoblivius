import { ObservableRef, IObservableRefConfig } from "./ObservableRef.js";

export class DeepObservableRef<T> extends ObservableRef<T> {
  public constructor(config: IObservableRefConfig<T>) {
    super(config);

    this.ref.setValue(
      this.createProxy(this.ref.getValue())
    );
  }

  private createProxy(raw: T) {
    if (raw && typeof raw === "object") {
      const ctx = this;

      return new Proxy(raw, {
        set(target, p, newValue, receiver) {
          const oldValue = Reflect.get(target, p, receiver);
          const reflectInfo = Reflect.set(target, p, newValue, receiver);

          if (reflectInfo && oldValue != newValue) {
            ctx.getObservable().notifyObservers(ctx.ref.getValue());
          }

          return reflectInfo;
        },
        get(target, p, receiver) {
          const response = Reflect.get(target, p, receiver);
          return ctx.createProxy(response as any);
        }
      });
    }

    return raw;
  }

  public override setValue(v: T, silent: boolean = false) {
    super.setValue(
      this.createProxy(v),
      silent
    );
  }

  public getValue() {
    return this.ref.getValue();
  }
};
