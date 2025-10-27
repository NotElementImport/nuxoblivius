import { VElement } from "@nuxoblivius/v-dom/VElement";
import { BaseWidget } from "../BaseWidget.js";

interface SpinnerOptions {
  style?: string;
}

export class Spinner extends BaseWidget<SpinnerOptions> {
  protected drawContent(
    { style }: SpinnerOptions,
    __?: SpinnerOptions,
  ): VElement {
    return new VElement("span", {
      style: style ?? "",
      class: `md-spinner`,
      children: [],
    });
  }
}
