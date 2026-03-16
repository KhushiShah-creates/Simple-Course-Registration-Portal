/*
This schema defines how student data is stored in MongoDB.
Each student has name, email and password.
*/

const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String
});

module.exports = mongoose.model("Student", StudentSchema);