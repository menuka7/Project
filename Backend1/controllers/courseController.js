import Course from "../models/Course.js";

export const createCourse = async(req,res)=>{

const course = await Course.create(req.body)

res.json(course)

}

export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate("instructor", "name email");
    if (course) {
      res.json(course);
    } else {
      res.status(404).json({ message: "Course not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

export const getCourses = async(req,res)=>{

const courses = await Course.find().populate("instructor","name email")

res.json(courses)

}