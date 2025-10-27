import { VElement } from "@nuxoblivius/v-dom/VElement";
import { BaseWidget } from "../BaseWidget.js";

interface IconOptions {
  name: string;
}

export class Icon extends BaseWidget<IconOptions> {
  protected drawContent(props: IconOptions, __?: IconOptions): VElement {
    const { name } = props;

    return new VElement("span", {
      class: `md-icon`,
      children: [name],
    });
  }
}
