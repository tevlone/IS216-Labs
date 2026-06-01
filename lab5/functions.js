function add(a, b) {
  return a + b;
}

console.log("Addition:", add(5, 3));

// Factorial
function factorial(n) {
  if (n === 0) return 1;
  return n * factorial(n - 1);
}

console.log("Factorial:", factorial(5));