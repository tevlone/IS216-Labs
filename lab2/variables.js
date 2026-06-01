let name = "Terrance";
let age = 25;
let price = 19.99;
let active = true;

console.log(name);
console.log(age);
console.log(price);
console.log(active);

// Value type example
let x = 5;
let y = x;

y = 10;

console.log("Value type:");
console.log("x =", x); // should still be 5
console.log("y =", y); // should be 10


// Reference type example
let obj1 = { age: 25 };
let obj2 = obj1;

obj2.age = 30;

console.log("Reference type:");
console.log("obj1.age =", obj1.age); // will change to 30
console.log("obj2.age =", obj2.age);
