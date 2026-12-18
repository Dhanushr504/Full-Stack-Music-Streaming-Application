import { db } from "../prisma/db.ts";

export async function createArtist(req, res) {
  try {
    const { name, imageUrl } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Artist name is required"
      });
    }

    const existingArtist = await db.orm.public.Artist
      .where({ name })
      .first();

    if (existingArtist) {
      return res.status(409).json({
        success: false,
        message: "Artist already exists"
      });
    }

    const artist = await db.orm.public.Artist.create({
      name,
      imageUrl: imageUrl || null
    });

    return res.status(201).json({
      success: true,
      message: "Artist created successfully",
      artist
    });
  } catch (error) {
    console.error("Create artist error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
}

export async function getArtists(req, res) {
  try {
    const artists = await db.orm.public.Artist.all();

    return res.status(200).json({
      success: true,
      artists
    });
  } catch (error) {
    console.error("Get artists error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
}