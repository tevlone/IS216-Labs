
class Student {
  constructor(id, name) {
    this.id = id;
    this.name = name;
  }
}

let students = [];

function addStudent(id, name) {
  let student = new Student(id, name);
  students.push(student);
}

addStudent(1, "Terrance");
addStudent(2, "John");

console.log(students);


// Search student by ID
function findStudent(id) {
  return students.find(student => student.id === id);
}

let result = findStudent(1);
console.log("Found:", result);


// Delete student by ID
function deleteStudent(id) {
  students = students.filter(student => student.id !== id);
}

deleteStudent(2);

console.log("After deletion:", students);
