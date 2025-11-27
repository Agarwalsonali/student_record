const express = require("express");
const verifyToken = require("../middlewares/authMiddleware");
const { getEnrollments, enrollStudent } = require("../controllers/enrollmentController");
const admin = require("../middlewares/adminMiddleware");
const router = express.Router();


router.get("/", verifyToken, getEnrollments);
router.post("/", verifyToken, admin ,enrollStudent);

module.exports = router;
