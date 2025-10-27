import type { DIInitial, DIInstance, DIKey, IDIContainer } from "../../domain/interface/IDIContainer.js";

export class BasicDIContainer implements IDIContainer {
  private readonly container: Map<DIKey, DIInitial> = new Map();

  public set(key: DIKey, initial: DIInitial): void {
    this.container.set(key, initial);
  }

  public get<T extends DIInstance>(key: DIKey): T {
    const initial = this.container.get(key);

    if (initial == null) {
      throw new Error("DI key is empty");
    }

    if (typeof initial === "function") {
      if (initial.name == "") {
        return initial(); // Builder function
      }
      // @ts-ignore
      return new initial(); // Constructor
    }

    return initial as T; // Singleton
  }
}
