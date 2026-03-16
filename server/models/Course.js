/*
This schema represents courses offered by the college.
Each course has a title and description.
*/

const mongoose = require("mongoose");

const CourseSchema = new mongoose.Schema({
  title: String,
  description: String
});

module.exports = mongoose.model("Course", CourseSchema);