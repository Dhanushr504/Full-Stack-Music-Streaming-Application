import { db } from "../prisma/db.ts";

export async function addFavorite(req, res) {
  try {
    const { songId } = req.body;

    if (!songId) {
      return res.status(400).json({
        success: false,
        message: "Song ID is required"
      });
    }

    const song = await db.orm.public.Song
      .where({ id: Number(songId) })
      .first();

    if (!song) {
      return res.status(404).json({
        success: false,
        message: "Song not found"
      });
    }

    const existingFavorite = await db.orm.public.Favorite
      .where({
        userId: req.user.userId,
        songId: Number(songId)
      })
      .first();

    if (existingFavorite) {
      return res.status(409).json({
        success: false,
        message: "Song is already in favorites"
      });
    }

    const favorite = await db.orm.public.Favorite.create({
      userId: req.user.userId,
      songId: Number(songId)
    });

    return res.status(201).json({
      success: true,
      message: "Song added to favorites successfully",
      favorite
    });
  } catch (error) {
    console.error("Add favorite error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
}

// get all faviourte songs:
export async function getMyFavorites(req, res) {
  try {
    const favorites = await db.orm.public.Favorite
      .where({
        userId: req.user.userId
      })
      .all();

    const songs = [];

    for (const favorite of favorites) {
      const song = await db.orm.public.Song
        .where({ id: favorite.songId })
        .first();

      if (song) {
        songs.push(song);
      }
    }

    return res.status(200).json({
      success: true,
      songs
    });
  } catch (error) {
    console.error("Get favorites error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
}

//remove Favourite songs

export async function removeFavorite(req, res) {
  try {
    const songId = Number(req.params.songId);

    if (!songId) {
      return res.status(400).json({
        success: false,
        message: "Invalid song ID"
      });
    }

    const favorite = await db.orm.public.Favorite
      .where({
        userId: req.user.userId,
        songId
      })
      .first();

    if (!favorite) {
      return res.status(404).json({
        success: false,
        message: "Song is not in favorites"
      });
    }

    await db.orm.public.Favorite
      .where({
        userId: req.user.userId,
        songId
      })
      .delete();

    return res.status(200).json({
      success: true,
      message: "Song removed from favorites successfully"
    });
  } catch (error) {
    console.error("Remove favorite error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
}