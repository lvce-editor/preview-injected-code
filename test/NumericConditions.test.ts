/** @jest-environment jsdom */
import { expect, test } from '@jest/globals'
import * as CheckConditionError from '../src/parts/CheckConditionError/CheckConditionError.ts'
import * as CheckSingleElementCondition from '../src/parts/CheckSingleElementCondition/CheckSingleElementCondition.ts'

test.each([11, 'toHaveText'])('accepts condition %s in webviews', async (condition) => {
  document.body.innerHTML = '<button class="target">Save</button>'
  const locator = { _selector: '.target' }
  await expect(CheckSingleElementCondition.checkSingleElementCondition(locator, condition, { text: 'Save' })).resolves.toStrictEqual({ error: false })
  expect(await CheckConditionError.checkConditionError(condition, locator)).toStrictEqual({ actual: 'Save', wasFound: true })
  document.body.replaceChildren()
  expect(await CheckConditionError.checkConditionError(condition, locator)).toStrictEqual({ actual: '', wasFound: false })
})
