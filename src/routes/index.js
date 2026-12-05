import express from "express";
import authRouter from "./authroot.js";
import categoryRouter from "./categoryRouter.js";
import uploadImageRouter from "./uploadImageRouter.js";

const router = express.Router();

router.use("/auth", authRouter);
router.use("/category",categoryRouter);
router.use("/upload", uploadImageRouter)

export default router;