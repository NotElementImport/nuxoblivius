import { VElement } from "@nuxoblivius/v-dom/VElement";
import { Property } from "@nuxoblivius/v-dom/Property";

import { VNode } from "@nuxoblivius/v-dom/VNode";
import type { StringTip, VNodeSlot } from "../interface.js";
import { BaseWidget } from "../BaseWidget.js";
import { useColor } from "../ColorPallete.js";
import { IVRenderFabric, IRenderNode } from "@nuxoblivius/v-dom/interface/IVFabricRender";
import { Spinner } from "./SpinnerWidget.js";

interface ButtonOptions {
  onClick?: () => void;
  children?: VNodeSlot;
  style?: string;
  type?: "filled" | "outlined" | "link" | "solid" | "default";
  color?: StringTip<"primary" | "success" | "danger" | "warning">;
  disabled?: boolean;
  loading?: boolean;
}

export class Button extends BaseWidget<ButtonOptions> {
  private _splash!: VElement;
  private _loadingElement!: VElement;
  private _prevSplashAnimation!: Animation;
  private _asyncLoading!: Property<boolean>;

  private get isLoading(): boolean {
    return this.options.loading || this._asyncLoading.get();
  }

  private animateSplash(event: TouchEvent | MouseEvent): void {
    if (this.options.disabled || this.isLoading) {
      return;
    }

    var pressX: number = 0;
    var pressY: number = 0;

    const target: HTMLSpanElement = event.target as any;
    const boundBox = target.getBoundingClientRect();

    const duration = Math.min(
      Math.max((boundBox.width + boundBox.height) * 1.3, 450),
      780
    );

    // @ts-ignore
    if (event.targetTouches) {
      // @ts-ignore
      const currentTouch: TouchInit = event.targetTouches[0];

      pressX = currentTouch.pageX - boundBox.x;
      pressY = currentTouch.pageY - boundBox.y;
    }
    else {
      // @ts-ignore
      pressX = event.offsetX;
      // @ts-ignore
      pressY = event.offsetY;
    }

    const middlePoint = (boundBox.width + boundBox.height) * 0.5;
    const currentPoint = (pressX + pressY);
    const dot = (middlePoint - Math.abs(middlePoint - currentPoint)) * (1 / middlePoint);

    const domElement: HTMLSpanElement = this._splash.getCache() as any;

    domElement.style.left = `${pressX}px`;
    domElement.style.top = `${pressY}px`;

    if (this._prevSplashAnimation) {
      this._prevSplashAnimation.cancel();
    }

    this._prevSplashAnimation = domElement.animate([
      { width: 0, opacity: 0.5 },
      { width: "100%", opacity: 0.5 },
      { width: "200%", opacity: 0 },
    ], {
      duration: duration * (1 + (dot * 0.65)),
      easing: "ease-out"
    });
  }

  protected override render(_: IVRenderFabric): IRenderNode {
    this._splash = new VElement("span", {
      class: "md-splash",
      children: [],
    });
    this._asyncLoading = new Property(false);
    this._loadingElement = new VElement('div', {
      class: `md-button-loading ${this.isLoading ? 'show' : ''}`,
      children: [
        new Spinner({}),
      ]
    });
    return super.render(_);
  }

  protected override patch(next: this): void {
    next._splash = this._splash;
    next._prevSplashAnimation = this._prevSplashAnimation;
    next._asyncLoading = this._asyncLoading;
    next._loadingElement = this._loadingElement;

    next._loadingElement.patchProps({
      class: `md-button-loading ${next.isLoading ? 'show' : ''}`,
    });

    super.patch(next);
  }

  protected drawContent({ disabled, color, type, children, onClick }: ButtonOptions, _?: ButtonOptions): VElement {
    const isLoading = this.isLoading;
    const statusClass = !disabled && !isLoading ? "enabled" : (!isLoading ? "disabled" : "");

    return new VElement("button", {
      onMousedown: (event: any) => {
        this.animateSplash(event);
      },
      onTouchstart: (event: any) => {
        this.animateSplash(event);
      },
      onClick: () => {
        const canClick = !(disabled || isLoading);

        if (onClick && canClick) {
          const response: unknown = onClick();

          if (response instanceof Promise) {
            this._asyncLoading.set(true);
            this.patch(this);

            response.then(() => {
              this._asyncLoading.set(false);
              this.patch(this);
            });
          }

          if (navigator.vibrate) {
            navigator.vibrate(2);
          }
        }
      },
      style: `${useColor(color ?? "primary")}; ${this.options.style ?? ""}`,
      class: `md-interactive md-container ${type ?? "filled"} ${statusClass} ${isLoading ? "loading" : ""}`.trim(),
      children: [
        this._splash,
        this._loadingElement,
        ...this.asSlot(children)
      ]
    });
  }
}
