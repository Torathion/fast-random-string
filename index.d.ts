declare module 'fast-random-string' {
  /** Options to build the charset string for the `CharsetCompiler` */
  export interface CharsetBuilderOptions {
    /** Base charset string to build the charset from */
    base?: string
    /** Include all lowercase and uppercase characters */
    letters?: boolean
    /** Include all numbers */
    numbers?: boolean
    /** Include special characters: `!@#$%^&*()_+-=[]{}|;:,.<> ?` */
    special?: boolean
  }

  /**
   *  Builder class compiling a string of characters into a byte array for the random string algorithm.
   */
  export class CharsetCompiler {
    constructor(charset?: string)
    /**
     *  Finalizes and compiles the charset.
     *
     * @returns the compiler instance.
     */
    build(): this
    /**
     *  Changes the case of the charset.
     *
     * @param stringCase - case of the charset ('upper' | 'lower')
     * @returns the compiler instance
     */
    case(stringCase: 'upper' | 'lower'): this
    /**
     *  Removes duplicates from the charset.
     *
     * @returns the compiler instance
     */
    unique(): this
    /**
     *  Creates a compiler with parts of the default charset.
     *
     * @param options - options object to flag what parts to include.
     * @returns the new compiler instance.
     */
    static FromOptions(options: CharsetBuilderOptions): CharsetCompiler
    /**
     *  The internal ASCII buffer.
     */
    get buffer(): Uint8Array
    /**
     *  The used charset.
     */
    get charset(): string
    /**
     *  The length of the compiler buffer.
     */
    get length(): number
    /**
     *  Flag indicating whether or not the compiler has been build yet.
     */
    get ready(): boolean
  }

  /**
   *  Generates a random string using a compiled charset.
   *
   * @param length - length of the random string.
   * @param charset - the built charset compiler.
   * @returns
   */
  export default function randomString(length: number, charset?: CharsetCompiler): string
}
