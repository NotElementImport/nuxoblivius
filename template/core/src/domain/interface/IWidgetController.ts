import { LifecycleCollector } from "../valueObject/LifecycleCollector.js";
import { IWidgetScope } from "./IWidgetScope.js";

export abstract class IWidgetController extends IWidgetScope {
  protected onMount(): void { }
  protected onUnMount(): void { }
  protected onUpdate(): void { }

  public init(): void {
    if (!this.isMounted()) {
      super.init();
      this.onMount();
    }
  }

  public destroy(): void {
    if (this.isMounted()) {
      super.destroy();
      this.onUnMount();
    }
  }
};
