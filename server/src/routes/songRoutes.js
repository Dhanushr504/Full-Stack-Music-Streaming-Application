import express from "express";
import {createSong,getSongs,getSongById,searchSongs} from "../controllers/songController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createSong);
router.get("/", protect, getSongs);
router.get("/search", protect, searchSongs);
router.get("/:id", protect, getSongById);

export default router;