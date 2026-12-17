import assert from 'node:assert/strict'
import { afterEach, mock, test } from 'node:test'
import { adjectives } from '../adjectives.ts'
import { animals } from '../animals.ts'
import { generateUsername, type Options } from '../generateUsername.ts'
import { nounSets } from '../nounSets.ts'

afterEach(() => mock.restoreAll())

test('generates adjective-animal### by default', () => {
  const [, animal] = generateUsername({ useRandomNumber: false }).split('-')

  assert.match(generateUsername(), /^[a-z]+-[a-z]+\d{3}$/)
  assert.ok(animals.includes(animal))
})

for (const [name, nouns] of Object.entries(nounSets)) {
  test(`picks the noun from ${name} when asked to`, () => {
    const [, noun] = generateUsername({ nouns: name as keyof typeof nounSets, useRandomNumber: false }).split('-')

    assert.ok(nouns.includes(noun))
  })
}

test('picks from every listed set when given several', () => {
  const options: Options = { nouns: ['animals', 'nature'], useRandomNumber: false }

  mock.method(Math, 'random', () => 0)
  assert.equal(generateUsername(options), `${adjectives.at(0)}-${animals.at(0)}`)

  mock.method(Math, 'random', () => 0.999999)
  assert.equal(generateUsername(options), `${adjectives.at(-1)}-${nounSets.nature.at(-1)}`)
})

test('rejects nouns it does not know', () => {
  // @ts-expect-error -- callers without type checking can pass anything
  assert.throws(() => generateUsername({ nouns: 'robots' }), /Invalid nouns "robots"/)
  // @ts-expect-error -- same, inside a list
  assert.throws(() => generateUsername({ nouns: ['animals', 'robots'] }), /Invalid nouns "animals,robots"/)
})

test('rejects an empty list of nouns', () => {
  assert.throws(() => generateUsername({ nouns: [] }), /Invalid nouns ""/)
})

test('omits the hyphen when useHyphen is false', () => {
  assert.match(generateUsername({ useHyphen: false }), /^[a-z]+\d{3}$/)
})

test('omits the number when useRandomNumber is false', () => {
  assert.match(generateUsername({ useRandomNumber: false }), /^[a-z]+-[a-z]+$/)
})

test('falls back to the defaults for options set to undefined', () => {
  const username = generateUsername({ useHyphen: undefined, useRandomNumber: undefined })

  assert.match(username, /^[a-z]+-[a-z]+\d{3}$/)
})

test('pads small numbers to three digits', () => {
  mock.method(Math, 'random', () => 0)

  assert.equal(generateUsername(), `${adjectives.at(0)}-${animals.at(0)}000`)
})

test('can pick the last word of each list and the largest number', () => {
  mock.method(Math, 'random', () => 0.999999)

  assert.equal(generateUsername(), `${adjectives.at(-1)}-${animals.at(-1)}999`)
})
