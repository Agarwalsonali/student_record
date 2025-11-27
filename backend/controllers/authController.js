const db = require("../db/index.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();

function generateToken(user) {
    return jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE }
    );
}

const facultyRegister = (req, res) => {
    const { Name, Designation, Email, Password } = req.body;

    db.query("SELECT * FROM FACULTY WHERE Email=?", [Email], (err, existing) => {
        if (err) return res.status(500).json(err);

        if (existing.length > 0)
            return res.status(400).json({ message: "Email already registered" });

      
        bcrypt.hash(Password, 10, (err, hashedPassword) => {
            if (err) return res.status(500).json(err);

            db.query(
                `INSERT INTO FACULTY (Name, Designation, Email, Password)
                 VALUES (?, ?, ?, ?)`,
                [Name, Designation, Email, hashedPassword],
                (err, result) => {
                    if (err) return res.status(500).json(err);

                    res.json({ message: "Faculty registered successfully!" });
                }
            );
        });
    });
};

const adminRegister = (req, res) => {
    const { Name, email, password } = req.body;

    db.query("SELECT * FROM ADMIN WHERE Email=?", [email], (err, adminRows) => {
        if (err) return res.status(500).json(err);

        if (adminRows.length > 0) {
            return res.status(400).json({ message: "Admin with this email already exists" });
        }

        db.query("SELECT * FROM FACULTY WHERE Email=?", [email], (err, facultyRows) => {
            if (err) return res.status(500).json(err);

            let Fac_ID = null;

            if (facultyRows.length === 0) {
               
                bcrypt.hash(password, 10, (err, hashedPass1) => {
                    if (err) return res.status(500).json(err);

                    db.query(
                        "INSERT INTO FACULTY (Name, Designation, Email, Password) VALUES (?, 'Admin', ?, ?)",
                        [Name, email, hashedPass1],
                        (err, facultyResult) => {
                            if (err) return res.status(500).json(err);

                            Fac_ID = facultyResult.insertId;

                           
                            bcrypt.hash(password, 10, (err, hashedPass2) => {
                                if (err) return res.status(500).json(err);

                                db.query(
                                    "INSERT INTO ADMIN (Fac_ID, Name, Email, Password) VALUES (?, ?, ?, ?)",
                                    [Fac_ID, Name, email, hashedPass2],
                                    (err, adminInsertResult) => {
                                        if (err) return res.status(500).json(err);

                                        return res.json({ message: "Admin registered successfully!" });
                                    }
                                );
                            });
                        }
                    );
                });
            } else {
                
                Fac_ID = facultyRows[0].Fac_ID;

                bcrypt.hash(password, 10, (err, hashedPass) => {
                    if (err) return res.status(500).json(err);

                    db.query(
                        "INSERT INTO ADMIN (Fac_ID, Name, Email, Password) VALUES (?, ?, ?, ?)",
                        [Fac_ID, Name, email, hashedPass],
                        (err, adminResult) => {
                            if (err) return res.status(500).json(err);

                            return res.json({ message: "Admin registered successfully!" });
                        }
                    );
                });
            }
        });
    });
};



const facultyLogin = (req, res) => {
    const { Email, Password } = req.body;

    console.log("REQ BODY:", req.body);

    db.query(
        "SELECT Fac_ID AS id, Email, Password, Name FROM FACULTY WHERE Email=?",
        [Email],
        (err, users) => {
            if (err) return res.status(500).json(err);

            console.log("DB USER ROW:", users);

            if (users.length === 0)
                return res.status(404).json({ message: "Faculty not found" });

            const user = users[0];

            if (!user.Password)
                return res.status(400).json({ message: "Password not set for this faculty" });

            bcrypt.compare(Password, user.Password, (err, isMatch) => {
                if (err) return res.status(500).json(err);

                if (!isMatch)
                    return res.status(400).json({ message: "Invalid Password" });

                const token = generateToken({
                    id: user.id,
                    email: user.Email,
                    role: "FACULTY"
                });

                res.json({
                    message: "Faculty logged in successfully",
                    token,
                    user
                });
            });
        }
    );
};


const adminLogin = (req, res) => {
    const { email, password } = req.body;

    db.query(
        "SELECT Admin_ID AS id, Email, Password, Name FROM ADMIN WHERE Email=?",
        [email],
        (err, users) => {
            if (err) return res.status(500).json(err);

            if (users.length === 0)
                return res.status(404).json({ message: "Admin not found" });

            const user = users[0];

            bcrypt.compare(password, user.Password, (err, isMatch) => {
                if (err) return res.status(500).json(err);

                if (!isMatch)
                    return res.status(400).json({ message: "Invalid Password" });

                const token = generateToken({
                    id: user.id,
                    email: user.Email,
                    role: "ADMIN"
                });

                res.json({
                    message: "Admin logged in successfully",
                    token,
                    user
                });
            });
        }
    );
};

module.exports = {
    facultyLogin,
    adminLogin,
    facultyRegister,
    adminRegister
};
