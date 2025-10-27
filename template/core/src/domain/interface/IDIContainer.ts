export type DIKey = Symbol | (new (...args: any[]) => any) | string;
export type DIInitial = (new () => any) | unknown | (() => unknown);
export type DIInstance = unknown;

export interface IDIContainer {
  set(key: DIKey, initial: DIInitial): void;
  get<T extends DIInstance>(key: DIKey): T;
}
