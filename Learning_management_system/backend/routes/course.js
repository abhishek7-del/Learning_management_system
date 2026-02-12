const router = require("express").Router();
const Course = require("../models/Course");
const auth = require("../middleware/auth");

// Create Course (Instructor only)
router.post("/", auth, async (req, res) => {
  if (req.user.role !== "instructor")
    return res.status(403).json("Only instructors allowed");

  const course = new Course({
    title: req.body.title,
    description: req.body.description,
    instructor: req.user.id
  });

  await course.save();
  res.json(course);
});

// Get All Courses
router.get("/", async (req, res) => {
  const courses = await Course.find().populate("instructor", "name");
  res.json(courses);
});

// Enroll in Course
router.post("/enroll/:id", auth, async (req, res) => {
  const course = await Course.findById(req.params.id);
  course.students.push(req.user.id);
  await course.save();
  res.json("Enrolled successfully");
});

module.exports = router;
