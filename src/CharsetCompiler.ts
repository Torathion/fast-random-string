const Letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
const Numbers = '0123456789'
const Special = '!@#$%^&*()_+-=[]{}|;:,.<> ?'
const DefaultCharset = `${Letters}${Numbers}${Special}`

export interface CharsetBuilderOptions {
  base?: string
  letters?: boolean
  numbers?: boolean
  special?: boolean
}

/**
 *  Builder class compiling a string of characters into a byte array for the random string algorithm.
 */
export default class CharsetCompiler {
  #buf: Uint8Array
  #charset: string
  #ready: boolean

  constructor(charset = DefaultCharset) {
    this.#charset = charset.trim()
    this.#buf = new Uint8Array(charset.length)
    this.#ready = false
  }

  /**
   *  Finalizes and compiles the charset.
   *
   * @returns the compiler instance.
   */
  build(): this {
    if (!this.#charset.length) {
      throw new Error('Unable to compile an empty charset.')
    }

    const splitted = this.#charset.split('')

    for (let i = splitted.length - 1; i >= 0; i--) {
      this.#buf[i] = splitted[i].codePointAt(0)!
    }

    this.#ready = true
    return this
  }

  /**
   *  Changes the case of the charset.
   *
   * @param stringCase - case of the charset ('upper' | 'lower')
   * @returns the compiler instance
   */
  case(stringCase: 'upper' | 'lower'): this {
    if (stringCase === 'upper') this.#charset = this.#charset.toUpperCase()
    else if (stringCase === 'lower') this.#charset = this.#charset.toLowerCase()
    return this
  }

  /**
   *  Removes duplicates from the charset.
   *
   * @returns the compiler instance
   */
  unique(): this {
    this.#charset = [...new Set(this.#charset.split(''))].join('')
    this.#buf = new Uint8Array(this.#charset.length)
    return this
  }

  /**
   *  Creates a compiler with parts of the default charset.
   *
   * @param options - options object to flag what parts to include.
   * @returns the new compiler instance.
   */
  static FromOptions(options: CharsetBuilderOptions): CharsetCompiler {
    let charset = options.base ?? ''
    if (options.letters) charset = `${charset}${Letters}`
    if (options.numbers) charset = `${charset}${Numbers}`
    if (options.special) charset = `${charset}${Special}`
    return new CharsetCompiler(charset)
  }

  /**
   *  The internal ASCII buffer.
   */
  get buffer(): Uint8Array {
    return this.#buf
  }

  /**
   *  The used charset.
   */
  get charset(): string {
    return this.#charset
  }

  /**
   *  The length of the compiler buffer.
   */
  get length(): number {
    return this.#buf.length
  }

  /**
   *  Flag indicating whether or not the compiler has been build yet.
   */
  get ready(): boolean {
    return this.#ready
  }
}
