import express from "express";
import {
  markAttendance,
  getAttendanceByCourse,
  getMyAttendance,
} from "../controllers/attendanceController.js";
import { protect } from "../middleware/authMid.js";

const router = express.Router();

router.route("/").post(protect, markAttendance);
router.route("/course/:courseId").get(protect, getAttendanceByCourse);
router.route("/my-attendance").get(protect, getMyAttendance);

export default router;
