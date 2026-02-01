import express from "express";
import {
  createLoan,
  getAllLoans,
  getMyLoans,
  reviewLoan,
} from "../controllers/loan.controller.js";
import { protect } from "../middleware/auth.js";
import { authorize } from "../middleware/role.js";

const router = express.Router();
router.get("/", protect, authorize("ADMIN"), getAllLoans);
router.post("/", protect, createLoan);

router.post("/", protect, authorize("AGENT"), createLoan);
router.get("/me", protect, authorize("AGENT"), getMyLoans);

router.patch("/:id/review", protect, authorize("ADMIN"), reviewLoan);

export default router;
