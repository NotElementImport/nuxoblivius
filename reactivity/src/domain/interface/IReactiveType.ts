export interface IReactiveType<T> {
  get(): T;
  set(value: T | ((value: T) => T)): void;
  clean(): void;
};
