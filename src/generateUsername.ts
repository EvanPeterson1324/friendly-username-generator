import { adjectives } from './adjectives.ts'
import { nounSets } from './nounSets.ts'

export type Options = {
  nouns?: keyof typeof nounSets
  useHyphen?: boolean
  useRandomNumber?: boolean
}

const randomIntBelow = (limit: number) => Math.floor(Math.random() * limit)

const randomItem = (items: readonly string[]) => items[randomIntBelow(items.length)]

const randomThreeDigits = () => String(randomIntBelow(1000)).padStart(3, '0')

export const generateUsername = ({ nouns = 'animals', useHyphen = true, useRandomNumber = true }: Options = {}) => {
  if (!Object.hasOwn(nounSets, nouns)) {
    throw new TypeError(`Unknown nouns "${nouns}". Choose one of: ${Object.keys(nounSets).join(', ')}`)
  }

  const words = [randomItem(adjectives), randomItem(nounSets[nouns])].join(useHyphen ? '-' : '')
  const number = useRandomNumber ? randomThreeDigits() : ''

  return words + number
}
