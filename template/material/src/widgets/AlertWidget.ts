import { VElement } from "@nuxoblivius/v-dom/VElement";
import { VNode } from "@nuxoblivius/v-dom/VNode";
import type { StringTip, VNodeSlot } from "../interface.js";
import { BaseWidget } from "../BaseWidget.js";
import { useColor } from "../ColorPallete.js";

interface AlertOptions {
  title?: VNodeSlot;
  content?: VNodeSlot;
  icon?: boolean | VNodeSlot;
  color?: StringTip<"primary" | "success" | "danger" | "warning">;
}

const autoIcon: any = {
  primary: "info",
  success: "check",
  warning: "warning",
  danger: "dangerous",
};

export class Alert extends BaseWidget<AlertOptions> {
  protected drawContent(
    { color, icon }: AlertOptions,
    __?: AlertOptions,
  ): VElement {
    const containerChild: VNode[] = [];
    const hasIcon = !!icon;

    this.pushSafe(
      containerChild,
      this.memo("icon", (icon) => {
        let iconChildren: VElement = icon as any;

        if (typeof icon === "boolean") {
          iconChildren = new VElement("span", {
            class: "md-icon",
            children: [autoIcon[color ?? "primary"]],
          });
        } else if (typeof icon === "string") {
          iconChildren = new VElement("span", {
            class: "md-icon",
            children: [icon],
          });
        }

        return new VElement("aside", {
          children: [...this.asSlot(iconChildren)],
        });
      }),
    );

    this.pushSafe(
      containerChild,
      this.memo(
        "title",
        (title) =>
          new VElement("header", {
            children: this.asSlot(title) as any,
          }),
      ),
    );

    this.pushSafe(
      containerChild,
      this.memo(
        "content",
        (content) =>
          new VElement("main", {
            children: this.asSlot(content) as any,
          }),
      ),
    );

    return new VElement("div", {
      style: useColor(color ?? "primary"),
      class: `md-alert md-container solid ${hasIcon ? "with-icon" : "basic"}`,
      children: containerChild,
    });
  }
}
