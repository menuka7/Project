import Assignment from "../models/Assignment.js";

// @desc    Create an assignment
// @route   POST /api/assignments
// @access  Instructor
export const createAssignment = async (req, res) => {
  try {
    const { course, title, description, dueDate, resourceFiles } = req.body;

    const assignment = new Assignment({
      course,
      instructor: req.user.id,
      title,
      description,
      dueDate,
      resourceFiles,
    });

    const createdAssignment = await assignment.save();
    res.status(201).json(createdAssignment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all assignments for a course
// @route   GET /api/assignments/course/:courseId
// @access  Private
export const getAssignmentsByCourse = async (req, res) => {
  try {
    const assignments = await Assignment.find({ course: req.params.courseId }).populate("instructor", "name email");
    res.json(assignments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Submit an assignment
// @route   POST /api/assignments/:id/submit
// @access  Student
export const submitAssignment = async (req, res) => {
  try {
    const { fileUrl } = req.body;
    const assignment = await Assignment.findById(req.params.id);

    if (assignment) {
      const alreadySubmitted = assignment.submissions.find(
        (s) => s.student.toString() === req.user.id.toString()
      );

      if (alreadySubmitted) {
        return res.status(400).json({ message: "Already submitted" });
      }

      assignment.submissions.push({
        student: req.user.id,
        fileUrl,
      });

      await assignment.save();
      res.status(201).json({ message: "Assignment submitted" });
    } else {
      res.status(404).json({ message: "Assignment not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Grade an assignment submission
// @route   PUT /api/assignments/:id/grade/:submissionId
// @access  Instructor
export const gradeAssignment = async (req, res) => {
  try {
    const { grade, feedback } = req.body;
    const assignment = await Assignment.findById(req.params.id);

    if (assignment) {
      if (assignment.instructor.toString() !== req.user.id.toString() && req.user.role !== 'admin') {
         return res.status(403).json({ message: "Not authorized to grade this assignment" });
      }

      const submission = assignment.submissions.id(req.params.submissionId);

      if (submission) {
        submission.grade = grade;
        submission.feedback = feedback;
        await assignment.save();
        res.json({ message: "Submission graded" });
      } else {
        res.status(404).json({ message: "Submission not found" });
      }
    } else {
      res.status(404).json({ message: "Assignment not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
