import express from "express";
import {
  getTestimonials,
  getAllTestimonials,
  createTestimonial,
  approveTestimonial,
  deleteTestimonial,
} from "../controllers/testimonialController.js";
import { protect } from "../middleware/authMid.js";

const router = express.Router();

router.route("/").get(getTestimonials).post(protect, createTestimonial);
router.route("/all").get(protect, getAllTestimonials);
router.route("/:id/approve").put(protect, approveTestimonial);
router.route("/:id").delete(protect, deleteTestimonial);

export default router;
