---
name: add-noun-set
description: Add a new set of nouns (for example "colors" or "instruments") that generateUsername can pick from through its `nouns` option. Use when asked to add, extend, or review a noun set or word list in this package.
---

# Add a noun set

A noun set is one file holding a list of words, plus one entry in `src/nounSets.ts`. The option
type, the validation, and the tests all read from `nounSets`, so nothing else in the code changes.

## Steps

1. **Create `src/<name>.ts`**, named after the set in the plural (`colors`, not `color`). Copy the
   shape of `src/foods.ts`: one exported array, one word per line.
2. **Register it in `src/nounSets.ts`**: import the list and add it to the `nounSets` object, keeping
   the entries in alphabetical order. The key is the value users pass as `nouns`.
3. **Document it**: add the name to the `nouns` comment in the README's Options section, and add a
   line under "Added" in `CHANGELOG.md`.
4. **Run `npm run lint && npm test`.** `wordLists.test.ts` checks the format of the new list and
   `generateUsername.test.ts` checks that the option picks from it. Neither needs editing.

## Choosing the words

This is the real work. The package exists to never produce an explicit or unkind username, so every
list is an allowlist.

- A word belongs only if it stays friendly next to **every** adjective in `src/adjectives.ts`. Read
  it against words like `big`, `wild`, `tender`, `little`, and `growing` before adding it.
- Leave out anything with a slang, innuendo, or insulting second meaning, anything that names a group
  of people, and brand names. When in doubt, leave it out.
- Use lowercase letters only: no spaces, hyphens, digits, or accents. Keep the list sorted and free
  of duplicates.
- Aim for at least 80 words. Fewer makes duplicate usernames noticeably more likely; if the new set
  is the smallest one, update the numbers in the README's "Heads up" note.

## Finishing

A new set is a new feature, so commit it as `feat: add the <name> noun set` and release it as a
minor version. Ask for a human review of the word list itself before merging.
