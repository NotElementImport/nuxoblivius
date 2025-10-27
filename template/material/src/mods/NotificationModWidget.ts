import type { VNode } from "@nuxoblivius/v-dom/VNode";
import { BaseWidget } from "../BaseWidget.js";
import { VElement } from "@nuxoblivius/v-dom/VElement";

export class NotificationMod extends BaseWidget<{ body: VNode }> {
  protected drawContent(next: { body: VNode }, _?: { body: VNode }): VElement {
    return new VElement("section", {
      class: "md-mod-notification",
      children: [],
    });
  }
}
