const db = require("../db/index.js");

const markAttendance = async (req, res) => {
    const { Std_ID, Lecture_ID, Is_Present } = req.body;

    try {
        db.query(
            `INSERT INTO ATTENDS(Std_ID, Lecture_ID, Is_Present)
             VALUES (?, ?, ?)`,
            [Std_ID, Lecture_ID, Is_Present]
        );

        res.json({ message: "Attendance marked!" });

    } catch (err) {
        res.status(500).json(err);
    }
};

const getAttendance = async (req, res) => {
    try {
        const result = db.query("SELECT * FROM ATTENDS");
        res.json(result);
    } catch (err) {
        res.status(500).json(err);
    }
};

module.exports = {
    markAttendance,
    getAttendance
}
