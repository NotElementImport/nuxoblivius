import { VElement } from "@nuxoblivius/v-dom/VElement";
import { VNode } from "@nuxoblivius/v-dom/VNode";
import type { StringTip, VNodeSlot } from "../interface.js";
import { BaseWidget } from "../BaseWidget.js";
import { useColor } from "../ColorPallete.js";

interface CardOptions {
  maxWidth?: string;
  class?: string;
  header?: VNodeSlot;
  body: VNodeSlot;
  color?: StringTip<"primary" | "success" | "danger" | "warning">;
  type?: "default" | "minimal" | "solid" | "outlined";
}

export class Card extends BaseWidget<CardOptions> {
  protected drawContent({ body, type, header, color, maxWidth, class: cssClass }: CardOptions, __?: CardOptions): VElement {
    const containerChild: VNode[] = [];
    color = useColor(color ?? "primary");

    if (header) {
      containerChild.push(
        new VElement("header", {
          class: "md-card-header",
          style: color,
          children: this.asSlot(header) as any
        })
      );
    }

    containerChild.push(
      new VElement("main", {
        class: "md-card-body",
        style: color,
        children: this.asSlot(body) as any
      })
    );

    return new VElement("div", {
      style: `${color}; width: min(100%, ${maxWidth ?? '100%'})`,
      class: `md-card ${type ?? "default"} ${cssClass ?? ""}`,
      children: containerChild,
    });
  }
}
