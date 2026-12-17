# Changelog

## 3.0.0

### Breaking changes
- Requires Node.js 22.12 or newer.
- The package is now an ES module. `require()` still works on supported Node versions.
- The word lists were rebuilt as vetted allowlists, so the set of possible usernames has changed. 553 adjectives and the animal "human" were removed.
- The internal `getRandomNumber` helper is no longer part of the published types.

### Fixes
- The number is now always three digits (`otter007`, not `otter7`).
- Passing an option as `undefined` now falls back to its default.
- Usernames are always lowercase (the adjective "French" is gone).
- "kookaburra" is spelled correctly, and duplicate words no longer skew the odds.

### Added
- A `nouns` option picks which nouns to use: `'animals'` (the default), `'foods'`, `'nature'`, or a list of them to combine.
- The `Options` type is exported.
