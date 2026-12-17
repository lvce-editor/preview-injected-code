import type { RpcRequest } from '../RpcMessage/RpcMessage.ts'
import * as TestCommandMap from '../TestCommandMap/TestCommandMap.ts'

export const handleMessageFromTestPort = async (event: MessageEvent<RpcRequest>): Promise<void> => {
  const { data, target } = event
  const { method, params, id } = data
  const fn = TestCommandMap.testCommandMap[method as keyof typeof TestCommandMap.testCommandMap] as
    | ((...args: readonly unknown[]) => unknown)
    | undefined
  if (!fn) {
    throw new Error('unsupported method')
  }
  const result = await fn(...params)
  const port = target as MessagePort
  port.postMessage({
    jsonrpc: '2.0',
    id,
    result,
  })
}
