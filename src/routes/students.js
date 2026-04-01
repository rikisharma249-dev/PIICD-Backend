const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const auth = require('../middleware/auth');

// Add Student
router.post('/', auth, async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.json(student);
});

// Get Students
router.get('/', auth, async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// Delete Student
router.delete('/:id', auth, async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "Student deleted" });
});

module.exports = router;