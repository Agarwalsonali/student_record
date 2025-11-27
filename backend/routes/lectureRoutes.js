const express = require("express");
const verifyToken = require("../middlewares/authMiddleware");
const { getLectures, addLecture } = require("../controllers/lectureController");
const admin = require("../middlewares/adminMiddleware");
const router = express.Router();


router.get("/", verifyToken, getLectures);
router.post("/", verifyToken, admin ,addLecture);

module.exports = router;
