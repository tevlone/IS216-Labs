let nums = [1, 2, 3, 4, 5];

// map (double values)
let doubled = nums.map(x => x * 2);
console.log("Doubled:", doubled);

// filter (even numbers)
let evens = nums.filter(x => x % 2 === 0);
console.log("Evens:", evens);

// reduce (sum)
let sum = nums.reduce((a, b) => a + b, 0);
console.log("Sum:", sum);