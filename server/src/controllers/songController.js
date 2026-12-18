import { db } from "../prisma/db.ts";

export async function createSong(req, res) {
  try {
    const {
      title,
      audioUrl,
      coverUrl,
      duration,
      artistId,
      albumId
    } = req.body;

    if (!title || !audioUrl || !duration || !artistId) {
      return res.status(400).json({
        success: false,
        message: "Title, audioUrl, duration and artistId are required"
      });
    }

    const artist = await db.orm.public.Artist
      .where({ id: Number(artistId) })
      .first();

    if (!artist) {
      return res.status(404).json({
        success: false,
        message: "Artist not found"
      });
    }

    if (albumId) {
      const album = await db.orm.public.Album
        .where({ id: Number(albumId) })
        .first();

      if (!album) {
        return res.status(404).json({
          success: false,
          message: "Album not found"
        });
      }
    }

    const song = await db.orm.public.Song.create({
      title,
      audioUrl,
      coverUrl: coverUrl || null,
      duration: Number(duration),
      artistId: Number(artistId),
      albumId: albumId ? Number(albumId) : null
    });

    return res.status(201).json({
      success: true,
      message: "Song created successfully",
      song
    });
  } catch (error) {
    console.error("Create song error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
}

//get all songs in database :

export async function getSongs(req, res) {
  try {
    const songs = await db.orm.public.Song.all();

    return res.status(200).json({
      success: true,
      songs
    });
  } catch (error) {
    console.error("Get songs error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
}


//Get song by ID

export async function getSongById(req, res) {
  try {
    const songId = Number(req.params.id);

    if (!songId) {
      return res.status(400).json({
        success: false,
        message: "Invalid song ID"
      });
    }

    const song = await db.orm.public.Song
      .where({ id: songId })
      .first();

    if (!song) {
      return res.status(404).json({
        success: false,
        message: "Song not found"
      });
    }

    return res.status(200).json({
      success: true,
      song
    });
  } catch (error) {
    console.error("Get song by ID error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
}

//search songs code:
export async function searchSongs(req, res) {
  try {
    const { query } = req.query;

    if (!query || !query.trim()) {
      return res.status(400).json({
        success: false,
        message: "Search query is required"
      });
    }

    const songs = await db.orm.public.Song
  .where((song) => song.title.ilike(`%${query.trim()}%`))
  .all();

    return res.status(200).json({
      success: true,
      songs
    });
  } catch (error) {
    console.error("Search songs error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
}