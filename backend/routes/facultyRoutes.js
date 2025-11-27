const express = require("express");
const verifyToken = require("../middlewares/authMiddleware");
const { getFaculty, addFaculty } = require("../controllers/facultyController");
const admin = require("../middlewares/adminMiddleware");
const router = express.Router();

router.get('/',verifyToken,getFaculty)
router.post('/',verifyToken,admin,addFaculty)

module.exports = router