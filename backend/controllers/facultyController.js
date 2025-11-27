const db = require('../db/index.js');


const getFaculty = (req, res) => {
    db.query("SELECT * FROM FACULTY", [], (err, faculty) => {
        if (err) return res.status(500).json(err);

        res.json(faculty);
    });
};


const addFaculty = (req, res) => {
    const { Name, Designation, Email, Password } = req.body;

    db.query(
        `INSERT INTO FACULTY(Name, Designation, Email, Password)
         VALUES (?, ?, ?, ?)`,
        [Name, Designation, Email, Password],
        (err, result) => {
            if (err) return res.status(500).json(err);

            res.json({ message: "Faculty added successfully!" });
        }
    );
};

module.exports = {
    getFaculty,
    addFaculty
};
