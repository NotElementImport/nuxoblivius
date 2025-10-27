import { IObservable } from "./IObservable.js";

export interface IObservableRef<T> {
  getObservable(): IObservable<[value: T]>;
  setValue(value: T, silent?: boolean): void;
  getValue(): T;
};
