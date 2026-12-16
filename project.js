// ========================================
// GOMYCODE PROJECT - FUNCTIONS
// ========================================

// ---------- 1. STRING MANIPULATION FUNCTIONS ----------

// Reverse a String
function reverseString(str) {
  return str.split("").reverse().join("");
}

// Count Characters
function countCharacters(str) {
  return str.length;
}

// Capitalize Words
function capitalizeWords(sentence) {
  return sentence.split(" ").map(word => word[0].toUpperCase() + word.slice(1)).join(" ");
}

// ---------- 2. ARRAY FUNCTIONS ----------

// Find Maximum and Minimum
function findMax(arr) {
  return Math.max(...arr);
}

function findMin(arr) {
  return Math.min(...arr);
}

// Sum of Array
function sumArray(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

// Filter Array - returns only even numbers
function filterArray(arr) {
  return arr.filter(num => num % 2 === 0);
}

// ---------- 3. MATHEMATICAL FUNCTIONS ----------

// Factorial
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

// Prime Number Check
function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i < n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// Fibonacci Sequence - up to n terms
function fibonacci(n) {
  let result = [0, 1];
  for (let i = 2; i < n; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }
  return result.slice(0, n);
}

// ---------- TESTS ----------

console.log(reverseString("hello")); // "olleh"
console.log(countCharacters("hello")); // 5
console.log(capitalizeWords("hello world")); // "Hello World"

console.log(findMax([1, 5, 3])); // 5
console.log(findMin([1, 5, 3])); // 1
console.log(sumArray([1, 2, 3, 4])); // 10
console.log(filterArray([1, 2, 3, 4, 5, 6])); // [2, 4, 6]

console.log(factorial(5)); // 120
console.log(isPrime(7)); // true
console.log(isPrime(10)); // false
console.log(fibonacci(6)); // [0, 1, 1, 2, 3, 5]