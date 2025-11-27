const db = require('../db/index.js');


const getStudents = (req, res) => {
    db.query("SELECT * FROM STUDENT", [], (err, students) => {
        if (err) {
            return res.status(500).json({
                message: 'internal server error'
            });
        }

        res.json(students);

    });
};

const addStudent = (req, res) => {
    const { Name, Gender, Age, Admission_Date, DOB, Email, Phone_no } = req.body;

    db.query(
        `INSERT INTO STUDENT(Name, Gender, Age, Admission_Date, DOB, Email, Phone_no)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [Name, Gender, Age, Admission_Date, DOB, Email, Phone_no],
        (err, result) => {
            if (err) return res.status(500).json(err);

            res.json({ message: "Student added successfully!" });
        }
    );
};

const updateStudent = (req, res) => {
    const { id } = req.params;
    const { Name, Gender, Age, Admission_Date, DOB, Email, Phone_no } = req.body;

    db.query(
        `UPDATE STUDENT 
         SET Name=?, Gender=?, Age=?, Admission_Date=?, DOB=?, Email=?, Phone_no=?
         WHERE Std_ID=?`,
        [Name, Gender, Age, Admission_Date, DOB, Email, Phone_no, id],
        (err, result) => {
            if (err) return res.status(500).json(err);

            if (result.affectedRows === 0)
                return res.status(404).json({ message: "Student not found" });

            res.json({ message: "Student updated successfully!" });
        }
    );
};

const deleteStudent = (req, res) => {
    const { id } = req.params;

    db.query(
        "DELETE FROM STUDENT WHERE Std_ID=?",
        [id],
        (err, result) => {
            if (err) return res.status(500).json(err);

            if (result.affectedRows === 0)
                return res.status(404).json({ message: "Student not found" });

            res.json({ message: "Student deleted successfully!" });
        }
    );
};

module.exports = {
    getStudents,
    addStudent,
    updateStudent,
    deleteStudent
};
