
class Student {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  display() {
    return this.name;
  }
}

let s1 = new Student("Terrance", 25);
console.log("Student:", s1.display());


// Inheritance example

class Person {
  constructor(name) {
    this.name = name;
  }
}

class Staff extends Person {
  constructor(name, position) {
    super(name);
    this.position = position;
  }

  getDetails() {
    return this.name + " - " + this.position;
  }
}

let staff1 = new Staff("John", "Lecturer");

console.log("Staff:", staff1.getDetails());


class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    return this.name + " makes a sound";
  }
}

class Dog extends Animal {
  speak() {
    return this.name + " barks";
  }
}

let dog = new Dog("Buddy");

console.log(dog.speak());
