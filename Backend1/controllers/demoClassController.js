import DemoClass from "../models/DemoClass.js";

// @desc    Book a demo class
// @route   POST /api/democlasses
// @access  Private
export const bookDemoClass = async (req, res) => {
  try {
    const { course, scheduledAt } = req.body;

    const demoClass = new DemoClass({
      student: req.user.id,
      course,
      scheduledAt,
    });

    const bookedDemoClass = await demoClass.save();
    res.status(201).json(bookedDemoClass);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get demo classes
// @route   GET /api/democlasses
// @access  Admin/Instructor
export const getDemoClasses = async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 'student') {
        query.student = req.user.id;
    }
    
    // For instructor, theoretically we should only show demo classes for their courses.
    // For simplicity right now, if not student, return all. We can filter later if needed.
    const demoClasses = await DemoClass.find(query)
        .populate("student", "name email")
        .populate("course", "title instructor");

    res.json(demoClasses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update demo class status/link
// @route   PUT /api/democlasses/:id
// @access  Admin/Instructor
export const updateDemoClass = async (req, res) => {
  try {
    if (req.user.role === "student") {
         return res.status(403).json({ message: "Not authorized" });
    }

    const { status, meetingLink } = req.body;
    const demoClass = await DemoClass.findById(req.params.id);

    if (demoClass) {
      demoClass.status = status || demoClass.status;
      demoClass.meetingLink = meetingLink || demoClass.meetingLink;

      const updatedDemoClass = await demoClass.save();
      res.json(updatedDemoClass);
    } else {
      res.status(404).json({ message: "Demo class not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
