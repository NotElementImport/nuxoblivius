import { Property } from "./Property.js";

export class Memo<T> extends Property<T> {
  public constructor(
    private readonly lazyFunc: () => T
  ) { super(); }

  public override init() {
    if (!this.currentValue) {
      this.currentValue = this.lazyFunc();
    }
  }
};
