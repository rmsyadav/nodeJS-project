const bcrypt = require('bcrypt');

const SALT_ROUNDS = 10;

/**
 * Encrypt (Hash) Password
 * @param {string} plainPassword
 * @returns {Promise<string>} hashedPassword
 */
const encryptPassword = async (plainPassword) => {
  try {
    const hash = await bcrypt.hash(plainPassword, SALT_ROUNDS);
    return hash;
  } catch (error) {
    throw new Error("Error encrypting password: " + error.message);
  }
};

/**
 * Verify Password (bcrypt cannot decrypt, it compares)
 * @param {string} plainPassword
 * @param {string} hashedPassword
 * @returns {Promise<boolean>}
 */
const verifyPassword = async (plainPassword, hashedPassword) => {
  try {
    return await bcrypt.compare(plainPassword, hashedPassword);
  } catch (error) {
    throw new Error("Error verifying password: " + error.message);
  }
};

module.exports = {
  encryptPassword,
  verifyPassword
};
