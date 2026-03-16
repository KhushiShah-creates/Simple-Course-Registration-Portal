/*
This route allows students to enroll in courses.
*/

const express = require("express");
const router = express.Router();
const Enrollment = require("../models/Enrollment");


// Enroll student
router.post("/", async (req, res) => {
  const enroll = new Enrollment(req.body);
  await enroll.save();

  res.json({ message: "Enrollment Successful" });
});

module.exports = router;