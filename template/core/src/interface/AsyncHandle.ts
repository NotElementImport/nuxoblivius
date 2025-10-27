import { IWidgetScope } from "../domain/interface/IWidgetScope.js";

export class AsyncHandle<T, K extends any[]> extends IWidgetScope {
  private _promiseHandle?: Promise<T>;
  private _isRunning?: boolean = false;
  private _isDone?: boolean = false;
  private _data?: T;
  private _error?: unknown;

  public constructor(private readonly _handle: (...args: K) => T) {
    super();
  }

  protected setRunning(value: boolean): void {
    this.setState(() => {
      this._isRunning = value;
    });
  }

  public isRunning(): boolean {
    return this._isRunning;
  }

  public isDone(): boolean {
    return this._isDone;
  }

  public isError(): boolean {
    return !!this._error;
  }

  public getError(): unknown {
    return this._error;
  }

  public getData(): Awaited<T> | null {
    return this._data ?? null as any;
  }

  public call(...args: K): Promise<T> {
    if (this._promiseHandle) {
      return this._promiseHandle;
    }

    this._error = undefined;
    this._isDone = false;
    this.setRunning(true);
    this._promiseHandle = new Promise<T>(async (resolve, reject) => {
      try {
        const response = await this._handle(...args);
        this._isDone = true;
        this._data = response;
        this.setRunning(false);
        resolve(response);
        this._promiseHandle = undefined;
      }
      catch (e) {
        this._error = e;
        this.setRunning(false);
        reject(e);
        this._promiseHandle = undefined;
      }
    });

    return this._promiseHandle;
  }
};
