/*
This file handles student registration and login APIs.
*/

const express = require("express");
const router = express.Router();
const Student = require("../models/Student");


// Register student
router.post("/register", async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.json({ message: "Student Registered" });
});


// Login student
router.post("/login", async (req, res) => {
  const student = await Student.findOne({
    email: req.body.email,
    password: req.body.password
  });

  if (student) {
    res.json({ message: "Login Successful", student });
  } else {
    res.json({ message: "Invalid credentials" });
  }
});

module.exports = router;