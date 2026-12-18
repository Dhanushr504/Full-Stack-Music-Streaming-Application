import express from "express";
import { createPlaylist,getMyPlaylists,getPlaylistById,addSongToPlaylist,removeSongFromPlaylist,updatePlaylist,deletePlaylist } from "../controllers/playlistController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createPlaylist);
router.get("/", protect, getMyPlaylists);
router.get("/:id", protect, getPlaylistById);
router.post("/:id/songs", protect, addSongToPlaylist);
router.delete("/:id/songs/:songId", protect, removeSongFromPlaylist);
router.put("/:id", protect, updatePlaylist);
router.delete("/:id", protect, deletePlaylist);


export default router;