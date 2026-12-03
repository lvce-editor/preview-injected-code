import * as ConditionValues from '../ConditionValues/ConditionValues.ts'
import * as GetConditionName from '../GetConditionName/GetConditionName.ts'

export const checkConditionError = (fnName: number | string, ...params: readonly unknown[]): unknown => {
  const name = GetConditionName.getConditionName(fnName) as keyof typeof ConditionValues
  const fn = ConditionValues[name] as (...args: readonly unknown[]) => unknown
  return fn(...params)
}
