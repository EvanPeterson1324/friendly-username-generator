![ts](https://badgen.net/badge/-/TypeScript/blue?icon=typescript&label)

# Friendly Username Generator
Tired of accidentally generating explicit usernames? Well fear no longer. This module will put your boss at ease by generating friendly usernames.

> **Version 3.0.0 is not on npm yet.** This page describes 3.0.0, but `npm install friendly-username-generator` still installs 2.0.4, which has no `nouns` option and runs on older versions of Node ([2.0.4 docs](https://www.npmjs.com/package/friendly-username-generator/v/2.0.4)). To try 3.0.0 today, install it from GitHub:
>
> ```sh
> npm install github:EvanPeterson1324/friendly-username-generator#v3.0.0
> ```

### Installing
```sh
npm install friendly-username-generator
```

Requires Node.js 22.12 or newer. On older versions of Node, stay on version 2.

### Importing
```js
import { generateUsername } from 'friendly-username-generator';

// or

const { generateUsername } = require('friendly-username-generator');
```

### Usage

```js
// Structure: (adjective-noun<random 3-digit number>)
generateUsername(); // --> "jolly-otter042"
```

### Options
You may pass options to `generateUsername`

```js
generateUsername({
  nouns: 'animals',       // which nouns to pick from: 'animals', 'foods', 'nature', or a list of them. ('animals' by default)
  useHyphen: false,       // if false, a hyphen will NOT be used. (true by default)
  useRandomNumber: false  // if false, a random number will NOT be appended. (true by default)
}); // --> "jollyotter"

generateUsername({ nouns: 'foods' });  // --> "sunny-waffle381"
generateUsername({ nouns: 'nature' }); // --> "gentle-meadow907"

// Pass a list to pick from several sets at once. Every word is equally likely,
// so bigger sets show up more often.
generateUsername({ nouns: ['animals', 'foods'] });
```

**Heads up:** turning off `useRandomNumber` makes duplicates much more likely. Without the number there are only 70,000 to 164,000 possible usernames, depending on the nouns, so you have a 50% chance of a repeat after generating just 300 to 500 of them. With the number, that takes 10,000 to 15,000.

### Good to know
- Usernames are random, not unique, so check new usernames against the ones you already have.
- Zero dependencies! This module will use only native code.
- Typescript!

### Contributing
The adjectives live in `src/adjectives.ts`, and each set of nouns has its own file, listed in `src/nounSets.ts`. A word belongs there only if it stays friendly next to every word it can be paired with. See [CHANGELOG.md](CHANGELOG.md) for what changed between versions.

### Enjoy the package?
If you'd like to support me, [buy me a coffee!](https://www.buymeacoffee.com/ezmacnsteeze)
