import express from "express";
import multer from "multer";
import path from "path";
import { detectBodyTypeFromImage } from "../ai/aiDecision.js";

const router = express.Router();

const upload = multer({
  dest: "uploads/",
});

router.post("/detect-body-type", upload.single("image"), async (req, res) => {
  try {
    const imagePath = req.file.path;

    const result = await detectBodyTypeFromImage(imagePath);

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: "Body detection failed" });
  }
});

export default router;