import { VElement } from "@nuxoblivius/v-dom/VElement";
import { BaseWidget } from "../BaseWidget.js";
import type { VNodeSlot } from "../interface.js";
import { Aligment } from "../Variables.js";

interface RowOptions {
  children: VNodeSlot;
  adaptive?: boolean;
  mainAligment?: Aligment;
  crossAligment?: Aligment;
  wrap?: boolean;
  space?: string | number;
  style?: string;
}

export class Row extends BaseWidget<RowOptions> {
  protected drawContent(
    {
      children,
      adaptive,
      space = 0.5,
      style,
      wrap = false,
      mainAligment,
      crossAligment,
    }: RowOptions,
    _?: RowOptions,
  ): VElement {
    mainAligment ??= Aligment.Start;
    crossAligment ??= Aligment.Start;

    if (typeof space == "number") {
      space = `${space}em`;
    }

    return new VElement("section", {
      style: `flex-wrap: ${wrap ? "wrap" : "nowrap"}; justify-content: ${mainAligment}; align-items: ${crossAligment}; --gap: ${space}; ${style ?? ""}`,
      class: `md-row md-gap ${adaptive ? "adaptive" : "hardcode"}`,
      children: this.asSlot(children),
    });
  }
}
