import { VElement } from "@nuxoblivius/v-dom/VElement";
import { BaseWidget } from "../BaseWidget.js";
import type { VNodeSlot } from "../interface.js";
import { Aligment } from "../Variables.js";

interface ColumnOptions {
  children: VNodeSlot;
  mainAligment?: Aligment;
  crossAligment?: Aligment;
  space?: string | number;
  style?: string;
}

export class Column extends BaseWidget<ColumnOptions> {
  protected drawContent(
    {
      children,
      space = 0.5,
      style,
      mainAligment,
      crossAligment,
    }: ColumnOptions,
    _?: ColumnOptions,
  ): VElement {
    mainAligment ??= Aligment.Start;
    crossAligment ??= Aligment.Start;

    if (typeof space == "number") {
      space = `${space}em`;
    }

    return new VElement("section", {
      style: `${space ? `--gap: ${space};` : ""}justify-content: ${mainAligment}; align-items: ${crossAligment}; ${style ?? ""}`,
      class: `md-column md-gap`,
      children: this.asSlot(children),
    });
  }
}
