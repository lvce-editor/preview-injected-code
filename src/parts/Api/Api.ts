export interface Api {
  readonly invoke: (method: string, ...params: readonly unknown[]) => Promise<unknown>
}
