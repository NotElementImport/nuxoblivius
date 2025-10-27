import type { Keys, StringTip } from "./interface.js";

export enum Aligment {
  Center = "center",
  Start = "start",
  End = "end",
  Stretch = "stretch",
  Between = "space-between",
  Around = "space-around",
  Evenly = "space-evenly",
}

export enum Orientation {
  Horizontal = "horizontal",
  Vertical = "vertical",
}

export enum Placement {
  TopLeft = "top-left",
  TopRight = "top-right",
  BottomLeft = "bottom-left",
  BottomRight = "bottom-right",
}

const colorPalette = {
  success: "var(--success)",
  danger: "var(--danger)",
  warning: "var(--warning)",
};

const getHtmlStyleFromColor = (data: SupportedColors): string => {
  return data !== "primary"
    ? `--base: ${(colorPalette as any)[data] ?? data}`
    : "";
};

export type SupportedColors = StringTip<"primary" | Keys<typeof colorPalette>>;
