const db = require("../db/index.js");


const addLecture = (req, res) => {
    const { Course_ID, Sem_ID, Lecture_Date, Lecture_Time, Topic } = req.body;

    db.query(
        `INSERT INTO LECTURE(Course_ID, Sem_ID, Lecture_Date, Lecture_Time, Topic)
         VALUES (?, ?, ?, ?, ?)`,
        [Course_ID, Sem_ID, Lecture_Date, Lecture_Time, Topic],
        (err, result) => {
            if (err) return res.status(500).json(err);

            res.json({ message: "Lecture added!" });
        }
    );
};


const getLectures = (req, res) => {
    db.query("SELECT * FROM LECTURE", [], (err, result) => {
        if (err) return res.status(500).json(err);

        res.json(result);
    });
};

module.exports = {
    addLecture,
    getLectures
};
