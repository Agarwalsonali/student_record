const express = require("express");
const verifyToken = require("../middlewares/authMiddleware");
const { getAttendance, markAttendance } = require("../controllers/attendanceController");
const admin = require("../middlewares/adminMiddleware");
const router = express.Router();

router.get("/",verifyToken, getAttendance);
router.post("/", verifyToken, admin ,markAttendance);

module.exports = router;
