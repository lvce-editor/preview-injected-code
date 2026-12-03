let port: MessagePort

export const set = (value: MessagePort): void => {
  port = value
}

export const get = (): MessagePort => {
  return port
}
