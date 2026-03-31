import { describe, it, expect } from 'vitest'
import randomString, { CharsetCompiler, DefaultCompiler } from 'src'

const UpperCaseRegex = /[A-Z]/

describe('fast-random-string', () => {
  it('can generate a string', () => {
    expect(randomString(0).length).toBe(0)
    expect(randomString(10).length).toBe(10)
    expect(randomString(100).length).toBe(100)
  })

  it('can generate large strings', () => {
    expect(randomString(1e6).length).toBe(1e6)
    expect(randomString(1e7).length).toBe(1e7)
  })

  it('crashes on charset compilers who have not been built yet', () => {
    expect(() => randomString(10, new CharsetCompiler())).toThrow('CharsetCompiler has not been built yet!')
  })

  describe('CharsetCompiler', () => {
    it('can create a new charset', () => {
      const charset = new CharsetCompiler('A').build()
      expect(randomString(5, charset)).toEqual('AAAAA')
    })

    it('can not build an empty charset', () => {
      expect(() => new CharsetCompiler('').build()).toThrow()
    })

    it('has metadata', () => {
      const c = new CharsetCompiler().build()
      expect(c.buffer.length).toBeGreaterThan(0)
      expect(c.charset).not.toBe('')
      expect(c.length).not.toBe(0)
    })

    it('can uniquefy charsets', () => {
      const charsetString = 'sdihjfgbvhsdfijhbsdfjkhbsdffuikbhjvgsdfw ubhjvki'
      const charset = new CharsetCompiler(charsetString)
      charset.unique().build()

      expect(charset.length).toBeLessThan(charsetString.length)
    })

    it('can change the casing of charsets', () => {
      const c1 = new CharsetCompiler('abcdefghijklmnopqrstuvwxyz').case('upper').build()
      expect(UpperCaseRegex.test(c1.charset)).toBe(true)
      expect(UpperCaseRegex.test(randomString(1000, c1))).toBe(true)

      const c2 = new CharsetCompiler('ABCDEFGHIJKLMNOPQRSTUVWXYZ').case('lower').build()
      expect(UpperCaseRegex.test(c2.charset)).toBe(false)
      expect(UpperCaseRegex.test(randomString(1000, c2))).toBe(false)
    })

    it('can create a charset from options', () => {
      const c = CharsetCompiler.FromOptions({ letters: true, numbers: true, special: true })
      expect(c.charset).toBe(DefaultCompiler.charset)
    })

    it('can create charset from options with a base charset', () => {
      const base = 'AAAAABBBB'
      const c = CharsetCompiler.FromOptions({ base, letters: true, numbers: true, special: true })
      expect(c.charset.length).toBeGreaterThan(DefaultCompiler.charset.length)
      expect(c.charset.replace(base, '')).toBe(DefaultCompiler.charset)
    })
  })
})
