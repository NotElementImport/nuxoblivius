export interface ISimpleRenderNode {
  textContent: string;
};

export interface IRenderNode extends ISimpleRenderNode {
  innerHTML: string;
  localName: string;
  parentNode?: IRenderNode;
  childNodes: IRenderNode[];
  appendChild(child: IRenderNode): void;
  insertBefore(newNode: IRenderNode, referenceNode: IRenderNode): void;
  replaceChild(child: IRenderNode, oldChild: IRenderNode): void;
  removeChild(child: IRenderNode): void;
  removeAttribute(name: string): void;
  addEventListener(name: string, callback: (v: Event) => any): void;
  removeEventListener(name: string, callback: (v: Event) => any): void;
  setAttribute(name: string, value: any): void;
  remove(): void;
  readonly lastChild: IRenderNode | undefined;
};

export interface IVRenderFabric {
  createTextElement(text: string): ISimpleRenderNode;
  createElement(name: string): IRenderNode;
  createFragment(): IRenderNode;
  createComponent(name: string): IRenderNode;
};
