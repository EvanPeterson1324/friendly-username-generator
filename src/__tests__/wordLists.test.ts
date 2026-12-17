import assert from 'node:assert/strict'
import { test } from 'node:test'
import { adjectives } from '../adjectives.ts'
import { nounSets } from '../nounSets.ts'

const wordLists = { adjectives, ...nounSets }

for (const [name, words] of Object.entries(wordLists)) {
  test(`${name} are lowercase letters only`, () => {
    assert.deepEqual(words.filter(word => !/^[a-z]+$/.test(word)), [])
  })

  test(`${name} are sorted and unique`, () => {
    assert.deepEqual(words, [...new Set(words)].sort())
  })
}
