// routes/walletRoutes.js
import express from "express";
import auth from "../middleware/auth.js";
import { addMoney, sendMoney, getHistory } from "../controller/walletController.js";

const router = express.Router();

router.post("/add", auth, addMoney);      // Add money
router.post("/send", auth, sendMoney);    // Send money
router.get("/history", auth, getHistory); // Get transactions

export default router;
