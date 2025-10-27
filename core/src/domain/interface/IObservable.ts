export type ObservableHandler = Function | any[];
type ToArgs<T> = T extends any[] ? T : [T];
export type ToHandle<T, R = void> = T extends (...args: infer A) => infer R
  ? (...args: A) => R
  : (...args: ToArgs<T>) => R;
export type HandleArgs<T> = T extends (...args: infer A) => any ? A : [];

export interface IObservable<T extends ObservableHandler> {
  addObserver(handle: ToHandle<T>): () => void;
  notifyObservers(...args: HandleArgs<ToHandle<T>>): void;
  removeObserver(handle: ToHandle<T>): void;
  clearObservers(): void;
};
