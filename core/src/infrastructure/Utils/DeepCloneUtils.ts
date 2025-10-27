import type { IClone } from "../../domain/interface/IClone.js";

export class DeepClone implements IClone {
  public clone<T>(item: T): T {
    if (typeof item !== "object")
      return item;
    return structuredClone(item);
  }
}
