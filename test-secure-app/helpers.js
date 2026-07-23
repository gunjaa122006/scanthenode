// String manipulation helper functions

/**
 * Capitalize first letter of string
 * @param {string} str - Input string
 * @returns {string} Capitalized string
 */
function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Reverse a string
 * @param {string} str - Input string
 * @returns {string} Reversed string
 */
function reverse(str) {
  if (!str) return '';
  return str.split('').reverse().join('');
}

/**
 * Count words in string
 * @param {string} str - Input string
 * @returns {number} Word count
 */
function wordCount(str) {
  if (!str) return 0;
  return str.trim().split(/\s+/).length;
}

module.exports = {
  capitalize,
  reverse,
  wordCount
};
