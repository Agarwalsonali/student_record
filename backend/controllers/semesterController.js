const db = require('../db/index.js');


const getSemesters = (req, res) => {
    db.query("SELECT * FROM SEMESTER", [], (err, result) => {
        if (err) return res.status(500).json(err);

        res.json(result);
    });
};


const addSemester = (req, res) => {
    const { Year, Term, Start_Date, End_Date } = req.body;

    db.query(
        `INSERT INTO SEMESTER(Year, Term, Start_Date, End_Date)
         VALUES (?, ?, ?, ?)`,
        [Year, Term, Start_Date, End_Date],
        (err, result) => {
            if (err) return res.status(500).json(err);

            res.json({ message: "Semester added successfully!" });
        }
    );
};

module.exports = {
    getSemesters,
    addSemester
};
