import type { Locator } from '../Locator/Locator.ts'
import * as QuerySelector from '../QuerySelector/QuerySelector.ts'
import * as QuerySelectorWithOptions from '../QuerySelectorWithOptions/QuerySelectorWithOptions.ts'

// TODO move all of these to test worker

export const toBeVisible = (locator: Locator): string => {
  return `expected selector to be visible ${locator._selector}`
}

export const toHaveValue = (locator: Locator, { value }: Readonly<{ value: string }>): string => {
  return `expected selector ${locator._selector} to have value ${value}`
}

const printLocator = (locator: Locator): string => {
  if (locator._nth !== -1) {
    return `${locator._selector}:nth(${locator._nth})`
  }
  if (locator._hasText) {
    return `${locator._selector} "${locator._hasText}"`
  }
  return `${locator._selector}`
}

export const toHaveText = (locator: Locator, { text }: Readonly<{ text: string }>): string => {
  const element = QuerySelectorWithOptions.querySelectorWithOptions(locator._selector, {
    nth: locator._nth,
    hasText: locator._hasText,
  })
  const locatorString = printLocator(locator)
  if (!element) {
    return `expected selector ${locatorString} to have text "${text}" element was not found`
  }
  return `expected selector ${locatorString} to have text "${text}" but was "${element.textContent}"`
}

export const toHaveAttribute = (locator: Locator, { key, value }: Readonly<{ key: string; value: string }>): string => {
  const element = QuerySelectorWithOptions.querySelectorWithOptions(locator._selector, {
    nth: locator._nth,
    hasText: locator._hasText,
  })
  const locatorString = printLocator(locator)
  if (!element) {
    return `expected ${locatorString} to have attribute ${key} ${value} but element was not found`
  }
  const actual = element.getAttribute(key)
  return `expected ${locatorString} to have attribute ${key} ${value} but was ${actual}`
}

export const toHaveCount = (locator: Locator, { count }: Readonly<{ count: number }>): string => {
  const locatorString = printLocator(locator)
  const elements = QuerySelector.querySelector(locator._selector)
  const actualCount = elements.length
  return `expected ${locatorString} to have count ${count} but was ${actualCount}`
}

const stringifyElement = (element: HTMLElement): string => {
  if (element.id) {
    return `#${element.id}`
  }
  if (element.className) {
    return `.${element.className}`
  }
  if (element === document.body) {
    return 'document.body'
  }
  return element.tagName
}

export const toBeFocused = (locator: Locator): string => {
  const locatorString = printLocator(locator)
  const { activeElement } = document
  const stringifiedActiveElement = stringifyElement(activeElement as HTMLElement)
  return `expected ${locatorString} to be focused but active element is ${stringifiedActiveElement}`
}

export const toHaveClass = (locator: Locator, { className }: Readonly<{ className: string }>): string => {
  const element = QuerySelector.querySelector(locator._selector).at(0)
  const locatorString = printLocator(locator)
  if (!element) {
    return `expected ${locatorString} to have class ${className} but element was not found`
  }
  return `expected ${locatorString} to have class ${className}`
}

export const toHaveId = (locator: Locator, { id }: Readonly<{ id: string }>): string => {
  const element = QuerySelector.querySelector(locator._selector).at(0)
  const locatorString = printLocator(locator)
  if (!element) {
    return `expected ${locatorString} to have id ${id} but element was not found`
  }
  return `expected ${locatorString} to have id ${id} but was ${element.id}`
}

export const toBeHidden = (locator: Locator): string => {
  const locatorString = printLocator(locator)
  return `expected ${locatorString} to be hidden`
}

export const toHaveCss = (locator: Locator, { key, value }: Readonly<{ key: string; value: string }>): string => {
  const element = QuerySelector.querySelector(locator._selector).at(0)
  const locatorString = printLocator(locator)
  if (!element) {
    return `expected ${locatorString} to have css ${key} ${value} but element was not found`
  }
  const style = getComputedStyle(element)
  const actual = (style as unknown as Readonly<Record<string, string>>)[key]
  return `expected ${locatorString} to have css ${key} ${value} but was ${actual}`
}
