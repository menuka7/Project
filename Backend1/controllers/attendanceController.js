import Attendance from "../models/Attendance.js";

// @desc    Mark attendance
// @route   POST /api/attendance
// @access  Instructor
export const markAttendance = async (req, res) => {
  try {
    const { course, date, attendees } = req.body; 
    // attendees is an array of objects: [{ student: id, status: 'Present'/'Absent'/'Late' }]

    if (!course || !date || !attendees || attendees.length === 0) {
      return res.status(400).json({ message: "Please provide course, date, and attendees data" });
    }

    const attendanceRecords = attendees.map((att) => ({
      course,
      student: att.student,
      date,
      status: att.status || "Present",
    }));

    const result = await Attendance.insertMany(attendanceRecords);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get attendance for a course by date
// @route   GET /api/attendance/course/:courseId
// @access  Instructor / Admin
export const getAttendanceByCourse = async (req, res) => {
  try {
    const { date } = req.query;
    let query = { course: req.params.courseId };
    
    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);
      query.date = { $gte: startDate, $lte: endDate };
    }

    const attendance = await Attendance.find(query).populate("student", "name email");
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged in student's attendance
// @route   GET /api/attendance/my-attendance
// @access  Student
export const getMyAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find({ student: req.user.id }).populate("course", "title");
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
