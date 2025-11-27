const db = require("../db/index.js");


const enrollStudent = (req, res) => {
    const { Std_ID, Course_ID, Sem_ID } = req.body;

    db.query(
        `INSERT INTO ENROLLMENT(Std_ID, Course_ID, Sem_ID)
         VALUES (?, ?, ?)`,
        [Std_ID, Course_ID, Sem_ID],
        (err, result) => {
            if (err) return res.status(500).json(err);

            res.json({ message: "Student enrolled successfully!" });
        }
    );
};


const getEnrollments = (req, res) => {
    db.query("SELECT * FROM ENROLLMENT", [], (err, result) => {
        if (err) return res.status(500).json(err);

        res.json(result);
    });
};

module.exports = {
    enrollStudent,
    getEnrollments
};
