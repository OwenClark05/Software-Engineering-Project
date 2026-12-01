const encoder = new TextEncoder()
const decoder = new TextDecoder()
const prefix = 'v1:'

async function deriveKey(password: string, userId: string) {
  const material = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveKey'])
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: encoder.encode(`passman:${userId}`), iterations: 210_000, hash: 'SHA-256' },
    material,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  )
}

export async function createVaultCrypto(password: string, userId: string) {
  const key = await deriveKey(password, userId)

  return {
    async encrypt(value: string) {
      const iv = crypto.getRandomValues(new Uint8Array(12))
      const ciphertext = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoder.encode(value))
      const bytes = new Uint8Array(iv.length + ciphertext.byteLength)
      bytes.set(iv)
      bytes.set(new Uint8Array(ciphertext), iv.length)
      return prefix + btoa(String.fromCharCode(...bytes))
    },
    async decrypt(value: string) {
      if (!value.startsWith(prefix)) return value
      const bytes = Uint8Array.from(atob(value.slice(prefix.length)), char => char.charCodeAt(0))
      const plaintext = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.slice(0, 12) }, key, bytes.slice(12))
      return decoder.decode(plaintext)
    },
  }
}
