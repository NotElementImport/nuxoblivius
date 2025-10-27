import { IObservable, ToHandle, HandleArgs, ObservableHandler } from "../../domain/interface/IObservable.js";

export class Observable<T extends ObservableHandler = []> implements IObservable<T> {
  private subscribers: Set<ToHandle<T>> = new Set<ToHandle<T>>();

  public addObserver(handle: ToHandle<T>) {
    this.subscribers.add(handle);
    return () => this.removeObserver(handle);
  }

  public notifyObservers(...args: HandleArgs<ToHandle<T>>) {
    for (const observer of this.subscribers.values()) {
      (observer as Function)(...args);
    }
  }

  public removeObserver(handle: ToHandle<T>) {
    this.subscribers.delete(handle);
  }

  public clearObservers() {
    this.subscribers.clear();
  }
};
