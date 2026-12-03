import type { RpcResponse } from '../RpcMessage/RpcMessage.ts'
import { createId } from '../Id/Id.ts'

const callbacks: Record<number, (value: RpcResponse) => void> = Object.create(null)

export const registerPromise = (): Readonly<{ id: number; promise: Promise<RpcResponse> }> => {
  const id = createId()
  const { resolve, promise } = Promise.withResolvers<RpcResponse>()
  callbacks[id] = resolve
  return {
    id,
    promise,
  }
}

export const resolve = (id: number, value: RpcResponse): void => {
  const fn = callbacks[id]
  delete callbacks[id]
  fn(value)
}
