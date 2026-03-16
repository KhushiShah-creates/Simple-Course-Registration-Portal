/*
This route returns available courses from the database.
*/

const express = require("express");
const router = express.Router();
const Course = require("../models/Course");


// Get all courses
router.get("/", async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

module.exports = router;