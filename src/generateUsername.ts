import { adjectives } from './adjectives.ts'
import { animals } from './animals.ts'

export type Options = {
  useHyphen?: boolean
  useRandomNumber?: boolean
}

const randomIntBelow = (limit: number) => Math.floor(Math.random() * limit)

const randomItem = (items: readonly string[]) => items[randomIntBelow(items.length)]

const randomThreeDigits = () => String(randomIntBelow(1000)).padStart(3, '0')

export const generateUsername = ({ useHyphen = true, useRandomNumber = true }: Options = {}) => {
  const separator = useHyphen ? '-' : ''
  const number = useRandomNumber ? randomThreeDigits() : ''

  return `${randomItem(adjectives)}${separator}${randomItem(animals)}${number}`
}
