import { describe, expect, test } from 'bun:test'

import {
  filterNetworkErrors,
  NETWORK_ERROR_ID,
  onlyHasNetworkErrors,
} from '../validation-error-helpers'

describe('validation-error-helpers', () => {
  test('detects remote validation failures that only contain network errors', () => {
    expect(
      onlyHasNetworkErrors([
        {
          id: NETWORK_ERROR_ID,
          message: 'Failed to connect to validation API',
        },
      ]),
    ).toBe(true)
  })

  test('does not treat mixed network and validation errors as network-only', () => {
    expect(
      onlyHasNetworkErrors([
        {
          id: NETWORK_ERROR_ID,
          message: 'Failed to connect to validation API',
        },
        {
          id: 'agent.ts',
          message: 'instructions: Required field is missing',
        },
      ]),
    ).toBe(false)
  })

  test('does not treat empty validation errors as network-only', () => {
    expect(onlyHasNetworkErrors([])).toBe(false)
  })

  test('filters network errors while preserving genuine validation errors', () => {
    expect(
      filterNetworkErrors([
        {
          id: NETWORK_ERROR_ID,
          message: 'Failed to connect to validation API',
        },
        {
          id: 'agent.ts',
          message: 'instructions: Required field is missing',
        },
      ]),
    ).toEqual([
      {
        id: 'agent.ts',
        message: 'instructions: Required field is missing',
      },
    ])
  })
})
