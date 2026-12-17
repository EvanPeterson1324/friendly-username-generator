import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as packageExports from '../index.ts'

test('exports only generateUsername', () => {
  assert.deepEqual(Object.keys(packageExports), ['generateUsername'])
})
