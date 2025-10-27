import type { VNode } from "@nuxoblivius/v-dom/VNode";

export type Slot<T> = T | T[];
export type VNodeSlot = Slot<string | VNode>;

export type StringTip<Tips extends PropertyKey> = Tips | (string & {});
export type Keys<T> = T extends Record<infer Key, unknown> ? Key : "";
