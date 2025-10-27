import type { EventList } from "../valueObject/EventList.js";
import type { IRenderNode } from "./IVRenderFabric.js";

export interface IPropPatch {
  update(item: IRenderNode, eventList: EventList, oldValue: Record<string, any>, newValue: Record<string, any>): void;
};
