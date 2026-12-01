const students = [
  { name: "Alice", score: 42 },
  { name: "Bob", score: 55 },
  { name: "Charlie", score: 68 },
  { name: "David", score: 48 },
  { name: "Eve", score: 91 },
];

function getPassedStudents(students) {
  return students
  .filter(student => student.score > 50)
  .map(student => student.score + (student.score*0.1))
  .reduce((acc, curr) => acc + curr, 0);
}

console.log(`Total score is ${getPassedStudents(students)}`);
