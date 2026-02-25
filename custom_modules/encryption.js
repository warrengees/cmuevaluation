const crypto = require('crypto');

const encryption = {
  /**
   * Encrypts plaintext using AES-256-GCM
   * @param {string} plaintext - Data to encrypt
   * @param {string} encryptionKey - Encryption key (should be 32 bytes or will be hashed)
   * @returns {string} Format: iv:authTag:encrypted (all hex-encoded)
   */
  encryptData: function (plaintext, encryptionKey = process.env.ENCRYPTION_KEY) {
    if (!encryptionKey) {
      throw new Error('Encryption key is required. Set ENCRYPTION_KEY environment variable.');
    }

    if (typeof plaintext !== 'string') {
      throw new TypeError('Plaintext must be a string');
    }

    try {
      const key = crypto.createHash('sha256').update(encryptionKey).digest();
      const iv = crypto.randomBytes(16);
      const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);

      let encrypted = cipher.update(plaintext, 'utf8', 'hex');
      encrypted += cipher.final('hex');

      const authTag = cipher.getAuthTag();

      return `${iv.toString('hex')}:${authTag.toString('hex')}:${encrypted}`;
    } catch (error) {
      throw new Error(`Encryption failed: ${error.message}`);
    }
  },

  /**
   * Decrypts ciphertext using AES-256-GCM
   * @param {string} ciphertext - Format: iv:authTag:encrypted (all hex-encoded)
   * @param {string} encryptionKey - Encryption key (should match encryption key)
   * @returns {string} Decrypted plaintext
   */
  decryptData: function (ciphertext, encryptionKey = process.env.ENCRYPTION_KEY) {
    if (!encryptionKey) {
      throw new Error('Encryption key is required. Set ENCRYPTION_KEY environment variable.');
    }

    if (!ciphertext || typeof ciphertext !== 'string') {
      throw new TypeError('Ciphertext must be a non-empty string');
    }

    try {
      const parts = ciphertext.split(':');
      if (parts.length !== 3) {
        throw new Error('Invalid ciphertext format (expected iv:authTag:encrypted)');
      }

      const [ivHex, authTagHex, encrypted] = parts.map(part => part.trim());

      if (!ivHex || !authTagHex || !encrypted) {
        throw new Error('Ciphertext contains empty components');
      }

      const key = crypto.createHash('sha256').update(encryptionKey).digest();
      const iv = Buffer.from(ivHex, 'hex');
      const authTag = Buffer.from(authTagHex, 'hex');

      if (iv.length !== 16) {
        throw new Error('Invalid IV length');
      }

      if (authTag.length !== 16) {
        throw new Error('Invalid authentication tag length');
      }

      const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
      decipher.setAuthTag(authTag);

      let decrypted = decipher.update(encrypted, 'hex', 'utf8');
      decrypted += decipher.final('utf8');

      return decrypted;
    } catch (error) {
      throw new Error(`Decryption failed: ${error.message}`);
    }
  },

  /**
   * Validates that a ciphertext has correct format without decrypting
   * @param {string} ciphertext - Ciphertext to validate
   * @returns {boolean} True if format is valid
   */
  isValidCiphertextFormat: function (ciphertext) {
    if (!ciphertext || typeof ciphertext !== 'string') {
      return false;
    }
    const parts = ciphertext.split(':');
    return parts.length === 3 && parts.every(part => part.trim().length > 0);
  }
};

// Example usage:
if (require.main === module) {
  // Set key in environment or use default for testing
  process.env.ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || 'RBvVScdbH22cLCgdQikrVK2fxt53Ce7J';

  const plaintext = 'Hello, World!';
  console.log('Original:', plaintext);

  const encrypted = encryption.encryptData(plaintext);
  console.log('Encrypted:', encrypted);

  const decrypted = encryption.decryptData(encrypted);
  console.log('Decrypted:', decrypted);

  console.log('Match:', plaintext === decrypted);
}

module.exports = encryption;