import express from "express";

import { initiateEsewa } from "../controllers/paymentController.js";  

//new router instance
const router = express.Router();

//define post route at
router.post("/esewa/initiate", initiateEsewa)

//export to mount in main app
export default router;
