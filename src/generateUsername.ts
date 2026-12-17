import { adjectives } from './adjectives.ts'
import { nounSets } from './nounSets.ts'

type NounSetName = keyof typeof nounSets

export type Options = {
  nouns?: NounSetName | NounSetName[]
  useHyphen?: boolean
  useRandomNumber?: boolean
}

const randomIntBelow = (limit: number) => Math.floor(Math.random() * limit)

const randomItem = (items: readonly string[]) => items[randomIntBelow(items.length)]

const randomThreeDigits = () => String(randomIntBelow(1000)).padStart(3, '0')

const nounsIn = (setNames: NounSetName[]) => {
  const allKnown = setNames.every(name => Object.hasOwn(nounSets, name))

  if (setNames.length === 0 || !allKnown) {
    throw new TypeError(`Invalid nouns "${setNames}". Choose one or more of: ${Object.keys(nounSets).join(', ')}`)
  }

  return setNames.flatMap(name => nounSets[name])
}

export const generateUsername = ({ nouns = 'animals', useHyphen = true, useRandomNumber = true }: Options = {}) => {
  const nounPool = nounsIn([nouns].flat())
  const words = [randomItem(adjectives), randomItem(nounPool)].join(useHyphen ? '-' : '')
  const number = useRandomNumber ? randomThreeDigits() : ''

  return words + number
}
