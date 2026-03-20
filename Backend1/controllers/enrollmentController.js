import Enrollment from "../models/Enrollment.js";

// @desc    Create a new enrollment
// @route   POST /api/enrollments
// @access  Private
export const createEnrollment = async (req, res) => {
  try {
    const { course, paymentMethod } = req.body;
    
    // Check if user already enrolled
    const existingEnrollment = await Enrollment.findOne({ student: req.user.id, course });
    if (existingEnrollment) {
      return res.status(400).json({ message: "Already enrolled in this course" });
    }

    const enrollment = new Enrollment({
      student: req.user.id,
      course,
      paymentMethod,
      paymentStatus: "Completed", // Simulating successful payment for now
    });

    const createdEnrollment = await enrollment.save();
    res.status(201).json(createdEnrollment);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Get logged in user's enrollments
// @route   GET /api/enrollments/my-enrollments
// @access  Private
export const getMyEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user.id })
      .populate("course", "title description image category instructor")
      .populate({
        path: "course",
        populate: {
          path: "instructor",
          select: "name email"
        }
      });
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Get all enrollments (Admin/Instructor)
// @route   GET /api/enrollments
// @access  Private/Admin|Instructor
export const getEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find()
      .populate("student", "name email")
      .populate("course", "title");
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
