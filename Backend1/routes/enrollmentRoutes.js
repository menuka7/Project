import express from "express";
import { createEnrollment, getMyEnrollments, getEnrollments } from "../controllers/enrollmentController.js";
import { protect } from "../middleware/authMid.js";

const router = express.Router();

router.route("/")
  .post(protect, createEnrollment)
  .get(protect, getEnrollments);

router.get("/my-enrollments", protect, getMyEnrollments);

export default router;
