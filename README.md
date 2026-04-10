# custom-utility-library

A production-grade, **zero-dependency** TypeScript utility library focused on **immutability**, **type safety**, and **functional optics**.



## Features

- **Immutable** — never mutates your original data
- **Type-safe** — full TypeScript generics and IDE IntelliSense
- **Tree-shakeable** — import only what you need
- **Zero dependencies** — nothing extra in your bundle
- **100% tested** — every branch and edge case covered

---

## Installation

```bash
npm install custom-utility-library
```

---

## API

### `map`
Transform every element in an array.
```ts
import { map } from 'custom-utility-library';

map(x => x * 2, [1, 2, 3]); 
```

---

### `filter`
Keep only elements that match a condition.
```ts
import { filter } from 'custom-utility-library';

const users = [{ name: 'Alice', active: true }, { name: 'Bob', active: false }];
filter(u => u.active, users); 
```

---

### `reduce`
Collapse an array into a single value, left to right.
```ts
import { reduce } from 'custom-utility-library';

reduce((acc, val) => acc + val, 0, [1, 2, 3]); 
```

---

### `reduceRight`
Same as `reduce` but processes right to left.
```ts
import { reduceRight } from 'custom-utility-library';

reduceRight((acc, val) => acc - val, 100, [10, 5]); 
```

---

### `some`
Returns `true` if at least one element matches.
```ts
import { some } from 'custom-utility-library';

some(x => x > 3, [1, 2, 4]); 
```

---

### `every`
Returns `true` only if all elements match.
```ts
import { every } from 'custom-utility-library';

every(x => x > 0, [1, 2, 3]); 
```

---

### `find`
Search a list by a predicate or by a key-value pair.
```ts
import { find } from 'custom-utility-library';

const users = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }];


find(users, u => u.id === 1); 


find(users, 'name', 'Bob'); 
```

---

### `pluck`
Extract specific fields from every item in a list.
```ts
import { pluck } from 'custom-utility-library';

const data = [
  { id: 1, info: { email: 'a@test.com' }, tags: ['dev'] },
  { id: 2, info: { email: 'b@test.com' }, tags: ['hr'] },
];

pluck('id', data);           
pluck('info.email', data);   
pluck(['id', 'tags'], data); 
```

---

### `lens` / `view` / `set`
Focus on a nested value to read or update it — without mutating the original.
```ts
import { lens, view, set } from 'custom-utility-library';

const user = {
  id: 1,
  profile: { settings: { theme: 'light' } }
};

const themeLens = lens('profile.settings.theme');

view(themeLens, user);              

const updated = set(themeLens, 'dark', user);

console.log(user.profile.settings.theme);    
console.log(updated.profile.settings.theme);
```

---

## License

MIT
