const express = require("express");
const verifyToken = require("../middlewares/authMiddleware");
const { getSemesters, addSemester } = require("../controllers/semesterController");
const admin = require("../middlewares/adminMiddleware");
const router = express.Router();

router.get("/", verifyToken, getSemesters);
router.post("/", verifyToken, admin ,addSemester);

module.exports = router;
