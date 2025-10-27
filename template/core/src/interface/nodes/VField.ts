import { IVNode } from "../../domain/interface/IVNode.js";
import { VElement } from "./VElement.js";
import { Widget } from "./Widget.js";

type InputTypeAttribute =
  | "textarea"
  | "button"
  | "checkbox"
  | "color"
  | "date"
  | "datetime-local"
  | "email"
  | "file"
  | "hidden"
  | "image"
  | "month"
  | "number"
  | "password"
  | "radio"
  | "range"
  | "reset"
  | "search"
  | "submit"
  | "tel"
  | "text"
  | "time"
  | "url"
  | "week";

type InputModeAttribute =
  | "none"
  | "text"
  | "tel"
  | "url"
  | "email"
  | "numeric"
  | "decimal"
  | "search";

type InputAutoCapitalizeAttribute =
  | "off"
  | "none"
  | "on"
  | "sentences"
  | "words"
  | "characters";

export interface VFieldOptions {
  onChange: (value: unknown, ev: InputEvent) => unknown;
  name: string;
  defaultValue: unknown;
  type: InputTypeAttribute;
  inputmode: InputModeAttribute;
  autocapitalize: InputAutoCapitalizeAttribute;
  accept: string;
  disabled: boolean;
  required: boolean;
  readonly: boolean;
  placeholder: string;
};

export class VField extends Widget {
  protected readonly methodForOnChange: string = "onChange";
  protected readonly valueAttribute: string = "value";
  protected readonly typeOfField: InputTypeAttribute;

  private value: unknown = null;

  public constructor(
    protected readonly options: Partial<VFieldOptions> = {}
  ) {
    super();

    this.typeOfField = options.type ?? "text";

    if (this.typeOfField == "number" || this.typeOfField == "text") {
      this.methodForOnChange = "onInput";
    }

    if (this.typeOfField == "checkbox") {
      this.valueAttribute = "checked";
    }
    else if (this.typeOfField == "datetime-local" || this.typeOfField == "date") {
      this.valueAttribute = "valueAsDate";
    }

    if (options.defaultValue != null) {
      this.value = options.defaultValue;
      delete options.defaultValue;
    }
  }

  public getValue() {
    return this.value;
  }

  public setValue(value: any) {
    this.setState(() => {
      this.value = value;
    });
  }

  public getOptions() {
    return this.options;
  }

  protected onChange(ev: InputEvent) {
    var $target = ev.target as HTMLInputElement;

    if (this.typeOfField == "number") {
      this.value = $target.valueAsNumber;
    }
    else if (this.typeOfField == "checkbox") {
      this.value = $target.checked;
    }
    else if (this.typeOfField == "file") {
      this.value = $target.files;
    }
    else if (this.typeOfField == "date" || this.typeOfField == "datetime-local") {
      this.value = $target.valueAsDate;
    }
    else {
      this.value = $target.value;
    }

    if (this.options.onChange) {
      this.options.onChange(this.value, ev);
    }
  }

  protected build(): IVNode {
    const { onChange, defaultValue, ...props } = this.options;
    const vElementType = props['type'] == "textarea" ? "textarea" : "input";

    return new VElement(vElementType, {
      ...props,
      [this.valueAttribute]: this.value,
      [this.methodForOnChange]: (ev: InputEvent) => this.onChange(ev),
    });
  }
}
