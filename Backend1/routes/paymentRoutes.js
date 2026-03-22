
import express from "express";

import { initiateEsewa,verifyEsewa } from "../controllers/paymentController.js";  
import { protect } from "../middleware/authMid.js"; 


//new router instance
const router = express.Router();

//define post route at
router.post("/esewa/initiate",protect, initiateEsewa)

router.post("/verify",verifyEsewa);

//export to mount in main app
export default router;
