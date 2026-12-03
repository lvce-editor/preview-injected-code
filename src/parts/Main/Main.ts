import { apiFactory } from '../ApiFactory/ApiFactory.ts'
import * as HandleWindowMessage from '../HandleMessage/HandleMessage.ts'

declare global {
  var lvceRpc: typeof apiFactory
}

export const main = (): void => {
  window.addEventListener('message', HandleWindowMessage.handleWindowMessage)

  const apiKey = 'lvceRpc'
  globalThis[apiKey] = apiFactory
}
