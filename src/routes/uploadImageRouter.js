import express from "express";
import upload from "../middleware/uploadImage.js";
import { uploadImage } from "../controler/imageController.js";

const router = express.Router();

router.post("/upload", upload.single("image"), uploadImage);

export default router;