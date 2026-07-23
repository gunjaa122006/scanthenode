// Simple utility functions module

/**
 * Calculate the sum of numbers in an array
 * @param {Array} numbers - Array of numbers
 * @returns {number} Sum of all numbers
 */
function sum(numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

/**
 * Calculate the average of numbers in an array
 * @param {Array} numbers - Array of numbers
 * @returns {number} Average of numbers
 */
function average(numbers) {
  if (numbers.length === 0) return 0;
  return sum(numbers) / numbers.length;
}

/**
 * Find the maximum value in an array
 * @param {Array} numbers - Array of numbers
 * @returns {number} Maximum value
 */
function max(numbers) {
  return Math.max(...numbers);
}

/**
 * Find the minimum value in an array
 * @param {Array} numbers - Array of numbers
 * @returns {number} Minimum value
 */
function min(numbers) {
  return Math.min(...numbers);
}

/**
 * Format a number as currency
 * @param {number} amount - Amount to format
 * @param {string} currency - Currency code
 * @returns {string} Formatted currency string
 */
function formatCurrency(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency
  }).format(amount);
}

/**
 * Check if a number is even
 * @param {number} num - Number to check
 * @returns {boolean} True if even
 */
function isEven(num) {
  return num % 2 === 0;
}

/**
 * Check if a number is odd
 * @param {number} num - Number to check
 * @returns {boolean} True if odd
 */
function isOdd(num) {
  return num % 2 !== 0;
}

module.exports = {
  sum,
  average,
  max,
  min,
  formatCurrency,
  isEven,
  isOdd
};
