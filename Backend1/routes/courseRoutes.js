import express from "express"


import {createCourse, getCourses, getCourseById} from "../controllers/courseController.js"

//Create a new router instance
const router = express.Router()

//Route: POST /api/courses
router.post("/",createCourse)

// Route: GET /api/courses
router.get("/", getCourses)

// Route: GET /api/courses:id
router.get("/:id", getCourseById)

//export to mount in index.js
export default router