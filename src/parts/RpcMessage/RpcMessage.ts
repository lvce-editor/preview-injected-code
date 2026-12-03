export interface RpcRequest {
  readonly id?: number
  readonly method: string
  readonly params: readonly unknown[]
}

interface RpcError {
  readonly message: string
}

export type RpcResponse = Readonly<{ id: number }> & (Readonly<{ result: unknown }> | Readonly<{ error: RpcError }>)
