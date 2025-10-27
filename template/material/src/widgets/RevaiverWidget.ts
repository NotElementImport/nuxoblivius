import { VElement } from "@nuxoblivius/v-dom/VElement";
import type { VNodeSlot } from "../interface.js";
import { BaseWidget } from "../BaseWidget.js";
import { Orientation } from "../Variables.js";

interface RevaiverOptions {
  show?: boolean;
  orientation?: Orientation;
  childeren: VNodeSlot;
}

export class Revaiver extends BaseWidget<RevaiverOptions> {
  protected drawContent(
    props: RevaiverOptions,
    __?: RevaiverOptions,
  ): VElement {
    const {
      show: isShow = true,
      childeren,
      orientation = Orientation.Vertical,
    } = props;

    return new VElement("section", {
      class: `md-revaiver ${orientation} ${isShow ? "show" : "hide"}`,
      children: [
        new VElement("div", {
          class: `md-revaiver-content`,
          children: this.asSlot(childeren),
        }),
      ],
    });
  }
}
