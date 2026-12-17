import assert from 'node:assert/strict'
import { test } from 'node:test'
import { generateUsername } from '../generateUsername.ts'

test('generates a hyphenated username with a number by default', () => {
  assert.match(generateUsername(), /^[a-z]+-[a-z]+\d+$/)
})

test('omits the hyphen when useHyphen is false', () => {
  assert.match(generateUsername({ useHyphen: false }), /^[a-z]+\d+$/)
})

test('omits the number when useRandomNumber is false', () => {
  assert.match(generateUsername({ useRandomNumber: false }), /^[a-z]+-[a-z]+$/)
})
