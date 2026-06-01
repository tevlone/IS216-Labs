let num = -5;

if (num > 0) {
  console.log("Positive");
} else if (num < 0) {
  console.log("Negative");
} else {
  console.log("Zero");
}

// Multiplication table
for (let i = 1; i <= 5; i++) {
  for (let j = 1; j <= 5; j++) {
    console.log(i * j);
  }
}

// Prime number check
let n = 7;
let isPrime = true;

for (let i = 2; i < n; i++) {
  if (n % i === 0) {
    isPrime = false;
  }
}

console.log("Is Prime:", isPrime);

console.log("\nMenu Example:");

let choice = 2;

if (choice === 1) {
  console.log("You selected Option 1");
} else if (choice === 2) {
  console.log("You selected Option 2");
} else if (choice === 3) {
  console.log("You selected Option 3");
} else {
  console.log("Invalid choice");
}
