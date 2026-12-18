import express from "express";
import { createArtist,getArtists } from "../controllers/artistController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createArtist);
router.get("/", protect, getArtists);

export default router;