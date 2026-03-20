import express from "express";
import {
  createContact,
  getContacts,
  updateContactStatus,
} from "../controllers/contactController.js";
import { protect } from "../middleware/authMid.js";

const router = express.Router();

router.route("/").post(createContact).get(protect, getContacts);
router.route("/:id").put(protect, updateContactStatus);

export default router;
