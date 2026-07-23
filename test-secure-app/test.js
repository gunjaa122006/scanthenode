// Test file for utility functions
const utils = require('./server');

console.log('Testing Math Utilities...\n');

// Test sum
const numbers = [1, 2, 3, 4, 5];
console.log('Sum of [1,2,3,4,5]:', utils.sum(numbers));

// Test average
console.log('Average of [1,2,3,4,5]:', utils.average(numbers));

// Test max
console.log('Max of [1,2,3,4,5]:', utils.max(numbers));

// Test min
console.log('Min of [1,2,3,4,5]:', utils.min(numbers));

// Test currency formatting
console.log('Format 1234.56 as USD:', utils.formatCurrency(1234.56));

// Test even/odd
console.log('Is 4 even?', utils.isEven(4));
console.log('Is 5 odd?', utils.isOdd(5));

console.log('\nAll tests completed!');
