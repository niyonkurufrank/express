import express from "express";
import authRouter from "./authroot.js";
import categoryRouter from "./categoryRouter.js";
import uploadImageRouter from "./uploadImageRouter.js";
import sendEmail from "../../utils/sendEmail.js";

const router = express.Router();

router.use("/auth", authRouter);
router.use("/category",categoryRouter);
router.use("/upload", uploadImageRouter)
router.post("/email", sendEmail);

export default router;