const express = require("express");
const verifyToken = require("../middlewares/authMiddleware");
const { getCourses, addCourse } = require("../controllers/courseController");
const admin = require("../middlewares/adminMiddleware");
const router = express.Router();


router.get("/", verifyToken, getCourses);
router.post("/", verifyToken, admin ,addCourse);

module.exports = router;
