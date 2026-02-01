import express from "express";
import authRouter from "./auth.routes.js";
import loanRouter from "./loan.routes.js";

const router = express.Router();

router.use("/auth", authRouter);
router.use("/loan", loanRouter);

export default router;
