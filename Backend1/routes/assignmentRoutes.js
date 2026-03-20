import express from "express";
import {
  createAssignment,
  getAssignmentsByCourse,
  submitAssignment,
  gradeAssignment,
} from "../controllers/assignmentController.js";
import { protect } from "../middleware/authMid.js";

const router = express.Router();

router.route("/").post(protect, createAssignment);
router.route("/course/:courseId").get(protect, getAssignmentsByCourse);
router.route("/:id/submit").post(protect, submitAssignment);
router.route("/:id/grade/:submissionId").put(protect, gradeAssignment);

export default router;
