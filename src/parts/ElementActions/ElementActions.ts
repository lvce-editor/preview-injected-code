import * as DomEventType from '../DomEventType/DomEventType.ts'

export const mouseEvent = (element: Element, eventType: string, options: Readonly<MouseEventInit>): void => {
  const event = new MouseEvent(eventType, options)
  element.dispatchEvent(event)
}

export const mouseDown = (element: Element, options: Readonly<MouseEventInit>): void => {
  mouseEvent(element, DomEventType.MouseDown, options)
}

export const mouseUp = (element: Element, options: Readonly<MouseEventInit>): void => {
  mouseEvent(element, DomEventType.MouseUp, options)
}

export const contextMenu = (element: Element, options: Readonly<MouseEventInit>): void => {
  mouseEvent(element, DomEventType.ContextMenu, options)
}

export const click = (element: Element, options: Readonly<MouseEventInit>): void => {
  mouseDown(element, options)
  mouseEvent(element, DomEventType.Click, options)
  mouseUp(element, options)
  if (options.button === 2 /* right */) {
    contextMenu(element, options)
  }
}

export const hover = (element: Element, options: Readonly<MouseEventInit>): void => {
  mouseEvent(element, DomEventType.MouseEnter, options)
}

export const type = (element: HTMLInputElement | HTMLTextAreaElement, options: Readonly<{ text: string }>): void => {
  element.value = options.text
}

export const keyboardEvent = (element: Element, eventType: string, options: Readonly<KeyboardEventInit>): void => {
  const event = new KeyboardEvent(eventType, options)
  element.dispatchEvent(event)
}

export const keyDown = (element: Element, options: Readonly<KeyboardEventInit>): void => {
  keyboardEvent(element, DomEventType.KeyDown, options)
}

export const keyUp = (element: Element, options: Readonly<KeyboardEventInit>): void => {
  keyboardEvent(element, DomEventType.KeyUp, options)
}

const getEventClass = (eventType: string): typeof Event | typeof PointerEvent | typeof WheelEvent => {
  switch (eventType) {
    case DomEventType.Wheel:
      return WheelEvent
    case DomEventType.PointerDown:
    case DomEventType.PointerUp:
    case DomEventType.PointerMove:
      return PointerEvent
    default:
      return Event
  }
}

export const dispatchEvent = (element: Element, options: Readonly<{ type: string; init?: PointerEventInit & WheelEventInit }>): void => {
  const EventClass = getEventClass(options.type)
  const event = new EventClass(options.type, options.init)
  element.dispatchEvent(event)
}
