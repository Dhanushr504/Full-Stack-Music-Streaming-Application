import express from "express";
import { createAlbum,getAlbums } from "../controllers/albumController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createAlbum);
router.get("/", protect, getAlbums);

export default router;