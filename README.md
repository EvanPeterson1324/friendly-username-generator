![ts](https://badgen.net/badge/-/TypeScript/blue?icon=typescript&label)

# Friendly Username Generator
Tired of accidentally generating explicit usernames? Well fear no longer. This module will put your boss at ease by generating friendly usernames.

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
// Structure: (adjective-animal<random 3-digit number>)
generateUsername(); // --> "jolly-otter042"
```

### Options
You may pass options to `generateUsername`

```js
generateUsername({
  useHyphen: false,       // if false, a hyphen will NOT be used. (true by default)
  useRandomNumber: false  // if false, a random number will NOT be appended. (true by default)
}); // --> "jollyotter"
```

### Good to know
- Usernames are random, not unique. There are about 164,000 adjective and animal pairs (164 million usernames with the number), so check new usernames against the ones you already have.
- Zero dependencies! This module will use only native code.
- Typescript!

### Contributing
The word lists live in `src/adjectives.ts` and `src/animals.ts`. A word belongs there only if it stays friendly next to every word in the other list. See [CHANGELOG.md](CHANGELOG.md) for what changed between versions.

### Enjoy the package?
If you'd like to support me, [buy me a coffee!](https://www.buymeacoffee.com/ezmacnsteeze)
