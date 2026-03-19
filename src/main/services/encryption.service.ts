import { safeStorage } from 'electron';

export function encrypt(plaintext: string): string {
  if (!safeStorage.isEncryptionAvailable()) {
    // Fallback: base64 encode (not truly secure, but safeStorage unavailable on some Linux)
    return Buffer.from(plaintext).toString('base64');
  }
  const encrypted = safeStorage.encryptString(plaintext);
  return encrypted.toString('base64');
}

export function decrypt(ciphertext: string): string {
  if (!safeStorage.isEncryptionAvailable()) {
    return Buffer.from(ciphertext, 'base64').toString('utf-8');
  }
  const buffer = Buffer.from(ciphertext, 'base64');
  return safeStorage.decryptString(buffer);
}
