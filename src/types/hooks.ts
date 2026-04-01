export type Step = {
  delay: number;
  callback: () => void;
};

export type WindowEventHandlerMap = {
  [K in keyof WindowEventMap]?: (event: WindowEventMap[K]) => void;
};

export interface ElementPosition {
  top: number;
  bottom: number;
  left: number;
  right: number;
  width: number;
  height: number;
}
