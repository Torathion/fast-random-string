# fast-random-string

<p align="center">
<h1 align="center">Generate 100.000 characters in a millisecond!</h1>
<p align="center">
  <a href="https://www.npmjs.com/package/fast-random-string"><img src="https://img.shields.io/npm/v/fast-random-string?style=for-the-badge&logo=npm"/></a>
  <a href="https://npmtrends.com/fast-random-string"><img src="https://img.shields.io/npm/dm/fast-random-string?style=for-the-badge"/></a>
  <a href="https://bundlephobia.com/package/fast-random-string"><img src="https://img.shields.io/bundlephobia/minzip/fast-random-string?style=for-the-badge"/></a>
  <a href="./LICENSE"><img src="https://img.shields.io/github/license/Torathion/fast-random-string?style=for-the-badge"/></a>
  <a href="https://codecov.io/gh/torathion/fast-random-string"><img src="https://codecov.io/gh/torathion/fast-random-string/branch/main/graph/badge.svg?style=for-the-badge" /></a>
  <a href="https://github.com/torathion/fast-random-string/actions"><img src="https://img.shields.io/github/actions/workflow/status/torathion/fast-random-string/build.yml?style=for-the-badge&logo=esbuild"/></a>
  <a href="https://github.com/prettier/prettier#readme"><img alt="code style" src="https://img.shields.io/badge/code_style-prettier-ff69b4.svg?style=for-the-badge&logo=prettier"></a>
</p>
</p>

Tiny utility to generate random ASCII string blazingly fast utilizing byte arrays blazingly fast!

Caveats:
  - It can only generate strings with an ASCII number value of up to 255
  - It utilizes [`crypto.getRandomValues`](https://caniuse.com/?search=crypto.getRandomValues) (min node version 15.0.0)
  - It can generate any length of random strings, but the larger you make them, the more explosive the memory consumption will be as it builds buffers of the requested length.

## Usage

```ts
import randomString from 'fast-random-string'

randomString(10)
```

### With custom charset

The algorithm uses byte compiled string charsets to piece the characters byte by byte together. To generate a string with a custom charset, use the `CharsetCompiler` class:

```ts
import randomString, { CharsetCompiler } from 'fast-random-string'

// The string is the pool of characters. This one will generate strings with lots of "A"s.
const c = new CharsetCompiler('iuhdbfgoujhbdfgojuhjbdfgjhbAAAAAAAAAAAAA')

// You can adjust the case ('upper' | 'lower')
c.case('upper')

// or remove duplicates for balanced random strings entirely
c.unique()

// When you are done configuring, build it.
c.build()

// And use it
randomString(50, c)
```

More compact example using from options:

```ts
// Generate a random string with a charset of only letters and numbers
randomString(1e4, CharsetCompiler.FromOptions({ letters: true, numbers: true }).case('upper').build())
```

I have no idea what this would be useful for. It was just a fun idea I had when I was pen-testing web UI.

---
@ 2026 Torathion
