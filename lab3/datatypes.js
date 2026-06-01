let numbers = [5, 10, 2, 20, 15];

console.log("Max:", Math.max(...numbers));
console.log("Min:", Math.min(...numbers));

let book = {
  title: "Database Systems",
  author: "Terrance",
  price: 50
};

console.log(book.title);

let books = [
  { title: "Book1", price: 10 },
  { title: "Book2", price: 20 },
  { title: "Book3", price: 30 }
];

console.log(books[0].title);

console.log("\nType checking:");

console.log(typeof numbers);   // object (array)
console.log(typeof book);      // object
console.log(typeof book.title); // string
console.log(typeof book.price); // number

