import { VElement } from "@nuxoblivius/v-dom/VElement";
import { BaseWidget } from "../BaseWidget.js";
import type { VNodeSlot } from "../interface.js";

interface CenterOptions {
  children: VNodeSlot;
}

export class Center extends BaseWidget<CenterOptions> {
  protected drawContent(
    { children }: CenterOptions,
    _?: CenterOptions,
  ): VElement {
    return new VElement("section", {
      class: `md-center`,
      children: this.asSlot(children),
    });
  }
}
