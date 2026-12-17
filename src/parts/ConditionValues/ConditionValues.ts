import type { Locator } from '../Locator/Locator.ts'
import * as QuerySelectorWithOptions from '../QuerySelectorWithOptions/QuerySelectorWithOptions.ts'

export const toHaveText = (locator: Locator): Readonly<{ actual: string | null; wasFound: boolean }> => {
  const element = QuerySelectorWithOptions.querySelectorWithOptions(locator._selector, {
    nth: locator._nth,
    hasText: locator._hasText,
  })
  if (!element) {
    return {
      wasFound: false,
      actual: '',
    }
  }
  return {
    wasFound: true,
    actual: element.textContent,
  }
}

export const toHaveAttribute = (locator: Locator, { key }: Readonly<{ key: string }>): Readonly<{ actual: string | null; wasFound: boolean }> => {
  const element = QuerySelectorWithOptions.querySelectorWithOptions(locator._selector, {
    nth: locator._nth,
    hasText: locator._hasText,
  })
  if (!element) {
    return {
      wasFound: false,
      actual: '',
    }
  }
  const actual = element.getAttribute(key)
  return {
    wasFound: false,
    actual,
  }
}

export const toHaveCount = (locator: Locator): Readonly<{ actual: number }> => {
  const elements = QuerySelectorWithOptions.querySelector(locator._selector)
  const actualCount = elements.length
  return {
    actual: actualCount,
  }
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

export const toBeFocused = (locator: Locator): Readonly<{ actual: string }> => {
  const { activeElement } = document
  const stringifiedActiveElement = stringifyElement(activeElement as HTMLElement)
  return {
    actual: stringifiedActiveElement,
  }
}

export const toHaveClass = (locator: Locator, { className }: Readonly<{ className: string }>): Readonly<{ actual: string; wasFound: boolean }> => {
  const element = QuerySelectorWithOptions.querySelector(locator._selector).at(0)
  if (!element) {
    return {
      wasFound: false,
      actual: '',
    }
  }
  return {
    wasFound: true,
    actual: className,
  }
}

export const toHaveId = (locator: Locator): Readonly<{ actual: string; wasFound: boolean }> => {
  const element = QuerySelectorWithOptions.querySelector(locator._selector).at(0)
  if (!element) {
    return {
      wasFound: false,
      actual: '',
    }
  }
  return {
    wasFound: true,
    actual: element.id,
  }
}

export const toHaveCss = (locator: Locator, { key }: Readonly<{ key: string }>): Readonly<{ actual: string; wasFound: boolean }> => {
  const element = QuerySelectorWithOptions.querySelector(locator._selector).at(0)
  if (!element) {
    return {
      wasFound: false,
      actual: '',
    }
  }
  const style = getComputedStyle(element)
  const actual = (style as unknown as Readonly<Record<string, string>>)[key]
  return {
    wasFound: true,
    actual,
  }
}
