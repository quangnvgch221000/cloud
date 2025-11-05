const express = require("express");
const router = express.Router();

let students = [
  { id: 1, name: "Shiroko", age: 17 },
  { id: 2, name: "Serika", age: 16 },
  { id: 3, name: "Hoshino", age: 18 },
];


router.get("/students", (req, res) => {
  res.json(students);
});


router.post("/students", (req, res) => {
  const { name, age } = req.body;
    if (!name || !age) return res.status(400).json({ message: "Missing fields" });
  const newStudent = { id: Date.now(), name, age: parseInt(age) };
  students.push(newStudent);
  res.json(newStudent);
});


router.put("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, age } = req.body;
  const student = students.find((s) => s.id === id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    if (name) student.name = name;
    if (age) student.age = parseInt(age);
  res.json(student);
});


router.delete("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  students = students.filter((s) => s.id !== id);
  res.json({ message: "Deleted successfully" });
});

module.exports = router;
