/*
This file connects Node.js backend with MongoDB database
using mongoose. If connection succeeds, the server can store
and retrieve students, courses and enrollments.
*/

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/studentdb");
    console.log("MongoDB Connected");
  } catch (error) {
    console.log(error);
  }
};

module.exports = connectDB;