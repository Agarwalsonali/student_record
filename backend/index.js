const express = require('express');
const dotenv = require('dotenv')
const cors = require('cors')
const db = require('./db/index.js')
const authRoutes = require('./routes/authRoutes.js')
const studentRoutes =  require("./routes/studentRoutes.js")
const facultyRoutes= require("./routes/facultyRoutes.js")
const courseRoutes = require("./routes/courseRoutes.js")
const semesterRoutes = require("./routes/semesterRoutes.js")
const lectureRoutes = require("./routes/lectureRoutes.js")
const enrollmentRoutes = require("./routes/enrollmentRoutes.js")
const attendanceRoutes = require("./routes/attendanceRoutes.js")

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth',authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/faculty", facultyRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/semesters", semesterRoutes);
app.use("/api/lectures", lectureRoutes);
app.use("/api/enroll", enrollmentRoutes);
app.use("/api/attendance", attendanceRoutes);


app.get('/',(req,res)=>{
    res.json({
        message: "Student Record App is Running..."
    })
})

app.listen(process.env.PORT, ()=>{
    console.log(`Server running on port ${process.env.PORT}`);
})
