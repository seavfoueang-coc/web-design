const students = [
  { firstName: "An", lastName: "Nguyen", batch: "A", age: 20 },
  { firstName: "Bình", lastName: "Tran", batch: "A", age: 22 },
  { firstName: "Cẩm", lastName: "Le", batch: "A", age: 21 },
  { firstName: "An", lastName: "Pham", batch: "B", age: 19 },
];

function updateStudentAge(firstName, lastName, batch, newAge) {
  const student = students.find(
    (entry) =>
      entry.firstName === firstName &&
      entry.lastName === lastName &&
      entry.batch === batch,
  );

  if (!student) {
    return false;
  }

  student.age = newAge;
  return true;
}

updateStudentAge("An", "Pham", "B", 30);
console.log(JSON.stringify(students, null, 2));
