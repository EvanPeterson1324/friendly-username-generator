# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A zero-dependency TypeScript npm package (`friendly-username-generator`) that generates random,
non-explicit usernames in the form `adjective-noun###` (e.g. `jolly-otter042`). Published to npm as
an ES module; `exports`/`types` point at `build/` (compiled output), not `src/`.

Keeping the repo small and human-readable is a priority. Prefer deleting code, config, and
dependencies over adding them.

## Commands

- `npm run build` — clean `build/` and compile TypeScript (`tsc`)
- `npm test` — run the tests with Node's built-in test runner, straight from the `.ts` sources
- `node --test --test-name-pattern="<test name>" "src/**/*.test.ts"` — run a single test by name
- `node --test src/__tests__/generateUsername.test.ts` — run a single test file
- `npm run lint` — lint

`prepare` runs the build automatically on install, and `prepublishOnly` runs lint and tests before
publish. CI (`.github/workflows/lint-build-test.yml`) runs lint, build, and tests on Node 22 and 24.

## Architecture

- `src/generateUsername.ts` — the entire public logic: composes a random adjective, an optional
  hyphen, a random noun, and an optional zero-padded 3-digit number, based on `Options` (`nouns`
  defaults to `'animals'`; `useHyphen` and `useRandomNumber` default to true). `nouns` takes one set
  name or a list of them; a list is merged into one pool, so larger sets are picked more often by
  design. An unknown name or an empty list throws a `TypeError`.
- `src/adjectives.ts` and the noun sets (`src/animals.ts`, `src/foods.ts`, `src/nature.ts`) — the word
  lists. These must stay free of anything explicit, offensive, or NSFW — that's the entire premise of
  the package. They are allowlists: a noun belongs only if it stays friendly next to every adjective,
  and an adjective only if it stays friendly next to every noun in every set. Keep them lowercase,
  letters-only, sorted, unique, and one word per line (`wordLists.test.ts` enforces this).
  - `git log --oneline -- src/animals.ts src/adjectives.ts` shows the project's history of pruning
    words that turned out to be inappropriate — treat word list changes with the same scrutiny.
- `src/nounSets.ts` — maps each `nouns` option value to its list. To add a set, add one file and one
  entry here; the option type, validation, and tests pick it up automatically.
- `src/index.ts` — the public surface: `generateUsername` and the `Options` type. Keep it to that
  unless there's a deliberate reason to expand it.
- Tests live under `src/__tests__/`. They are compiled along with the sources so they get
  type-checked, and `files` in `package.json` keeps them out of the published package.
- Relative imports use the `.ts` extension so Node can run the sources directly; `tsc` rewrites them
  to `.js` in `build/`.

## Style

ESLint (`eslint.config.mjs`) enforces: 2-space indent, single quotes, **no semicolons**, 1tbs braces
(always use curly braces), and disallows `console.log` (warn/error are allowed). Match this style in
any new code. Commits follow Conventional Commits.
