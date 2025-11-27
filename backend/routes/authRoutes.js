const express = require("express");
const { facultyLogin, adminLogin, facultyRegister, adminRegister } = require("../controllers/authController");
const verifyToken = require("../middlewares/authMiddleware");
const router = express.Router();

router.post("/faculty/register", facultyRegister);
router.post("/admin/register", adminRegister);
router.post("/faculty/login", facultyLogin);
router.post("/admin/login", adminLogin);

router.get("/me", verifyToken, (req, res) => {
    return res.json({
        success: true,
        user: req.user,
    });
});

module.exports = router;
