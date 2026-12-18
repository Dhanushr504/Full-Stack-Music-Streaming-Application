import { db } from "../prisma/db.ts";

export async function createAlbum(req, res) {
  try {
    const { title, coverUrl, artistId } = req.body;

    if (!title || !artistId) {
      return res.status(400).json({
        success: false,
        message: "Album title and artistId are required"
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

    const album = await db.orm.public.Album.create({
      title,
      coverUrl: coverUrl || null,
      artistId: Number(artistId)
    });

    return res.status(201).json({
      success: true,
      message: "Album created successfully",
      album
    });
  } catch (error) {
    console.error("Create album error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
}

//getting all ablum details 
export async function getAlbums(req, res) {
  try {
    const albums = await db.orm.public.Album.all();

    return res.status(200).json({
      success: true,
      albums
    });
  } catch (error) {
    console.error("Get albums error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
}