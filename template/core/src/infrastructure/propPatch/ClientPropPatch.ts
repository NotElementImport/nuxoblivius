import type { IPropPatch } from "../../domain/interface/IPropPatch.js";
import type { IRenderNode } from "../../domain/interface/IVRenderFabric.js";
import type { EventList } from "../../domain/valueObject/EventList.js";

export class ClientPropPatch implements IPropPatch {
  public update(item: IRenderNode, eventList: EventList, oldValue: Record<string, any>, newValue: Record<string, any>): void {
    const allKeys = new Set([
      ...Object.keys(oldValue),
      ...Object.keys(newValue)
    ]);

    for (const key of allKeys) {
      const oldVal = oldValue[key];
      const newVal = newValue[key];

      if (key.startsWith("on")) {
        const eventName = key.slice(2).toLocaleLowerCase();

        if (!eventList.has(eventName)) {
          item.addEventListener(eventName, (e) => {
            eventList.get(eventName)?.(e);
          });
        }

        eventList.set(eventName, newVal);
      }
      else if (key.startsWith("key")) {
        continue;
      }
      else {
        if (oldVal !== newVal) {
          oldValue[key] = newVal;

          if (item.localName == "input") {
            if (key == "value") {
              // @ts-ignore
              (item as any as HTMLInputElement).value = newVal;
              continue;
            }
            else if (key == "valueAsDate") {
              // @ts-ignore
              (item as any as HTMLInputElement).valueAsDate = newVal;
              continue;
            }
            else if (key == "checked") {
              // @ts-ignore
              (item as any as HTMLInputElement).checked = newVal;
              continue;
            }
            else if (key == "disabled") {
              // @ts-ignore
              (item as any as HTMLInputElement).disabled = newVal;
              continue;
            }
            else if (key == "readonly") {
              // @ts-ignore
              (item as any as HTMLInputElement).readOnly = newVal;
              continue;
            }
          }

          if (typeof newVal === "undefined") {
            item.removeAttribute(key);
            delete oldValue[key];
          }
          else {
            item.setAttribute(key, `${newVal}`);
          }
        }
      }
    }
  }
}
