import CharsetCompiler from './CharsetCompiler'

export const DefaultCompiler = new CharsetCompiler().build()

const UI8 = Uint8Array
const RandomDecoder = new TextDecoder()
const RandomValuesChunkMax = 65536
const MaxChunkWindow = new UI8(RandomValuesChunkMax)

/**
 *  Generates a random string using a compiled charset.
 *
 * @param length - length of the random string.
 * @param charset - the built charset compiler.
 * @returns
 */
export default function randomString(length: number, charset = DefaultCompiler): string {
  if (!length) return ''
  if (!charset.ready) throw new Error('CharsetCompiler has not been built yet!')

  const randomBytes = fillRandomBytes(length)
  const resBytes = new UI8(length)
  const charsetBuf = charset.buffer
  const charCount = charset.length

  for (let i = length - 1; i >= 0; i--) {
    resBytes[i] = charsetBuf[randomBytes[i] % charCount]
  }

  return RandomDecoder.decode(resBytes)
}

function fillRandomBytes(length: number): Uint8Array {
  let randomBytes: Uint8Array
  if (length < RandomValuesChunkMax) {
    randomBytes = MaxChunkWindow.subarray(length)
    crypto.getRandomValues(randomBytes)
    return randomBytes
  } else {
    randomBytes = new UI8(length)
  }

  let offset = 0
  while (offset < length) {
    const remaining = length - offset
    // Math.min equivalent
    const chunkSize = remaining ^ ((RandomValuesChunkMax ^ remaining) & -(RandomValuesChunkMax < remaining))
    randomBytes.set(crypto.getRandomValues(chunkSize === RandomValuesChunkMax ? MaxChunkWindow : new UI8(chunkSize)), offset)
    offset += chunkSize
  }

  return randomBytes
}

export { default as CharsetCompiler } from './CharsetCompiler'
export { type CharsetBuilderOptions } from './CharsetCompiler'
