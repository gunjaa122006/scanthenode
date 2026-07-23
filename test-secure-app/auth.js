// Utility functions for data processing

/**
 * Format user data for response
 * @param {object} user - User object
 * @returns {object} Formatted user
 */
function formatUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email
  };
}

/**
 * Validate email format
 * @param {string} email - Email address
 * @returns {boolean} Valid or not
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Generate unique ID
 * @returns {number} Unique ID
 */
function generateId() {
  return Date.now();
}

module.exports = {
  formatUser,
  isValidEmail,
  generateId
};
