import { db } from "../prisma/db.ts";

export async function createPlaylist(req, res) {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Playlist name is required"
      });
    }

    const playlist = await db.orm.public.Playlist.create({
      name,
      userId: req.user.userId
    });

    return res.status(201).json({
      success: true,
      message: "Playlist created successfully",
      playlist
    });
  } catch (error) {
    console.error("Create playlist error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
}

//get the playlist of logined user 

export async function getMyPlaylists(req, res) {
  try {
    const playlists = await db.orm.public.Playlist
      .where({ userId: req.user.userId })
      .all();

    return res.status(200).json({
      success: true,
      playlists
    });
  } catch (error) {
    console.error("Get playlists error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
}

//get playlist by id :
export async function getPlaylistById(req, res) {
  try {
    const playlistId = Number(req.params.id);

    if (!playlistId) {
      return res.status(400).json({
        success: false,
        message: "Invalid playlist ID"
      });
    }

    const playlist = await db.orm.public.Playlist
      .where({
        id: playlistId,
        userId: req.user.userId
      })
      .first();

    if (!playlist) {
      return res.status(404).json({
        success: false,
        message: "Playlist not found"
      });
    }

    const playlistSongs = await db.orm.public.PlaylistSong
      .where({ playlistId })
      .all();

    const songs = [];

    for (const playlistSong of playlistSongs) {
      const song = await db.orm.public.Song
        .where({ id: playlistSong.songId })
        .first();

      if (song) {
        songs.push(song);
      }
    }

    return res.status(200).json({
      success: true,
      playlist,
      songs
    });
  } catch (error) {
    console.error("Get playlist by ID error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
}

//saving song to specific playlist:

export async function addSongToPlaylist(req, res) {
  try {
    const playlistId = Number(req.params.id);
    const { songId } = req.body;

    if (!playlistId || !songId) {
      return res.status(400).json({
        success: false,
        message: "Playlist ID and song ID are required"
      });
    }

    const playlist = await db.orm.public.Playlist
      .where({
        id: playlistId,
        userId: req.user.userId
      })
      .first();

    if (!playlist) {
      return res.status(404).json({
        success: false,
        message: "Playlist not found"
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

    const playlistSong = await db.orm.public.PlaylistSong.create({
      playlistId,
      songId: Number(songId)
    });

    return res.status(201).json({
      success: true,
      message: "Song added to playlist successfully",
      playlistSong
    });
  } catch (error) {
    console.error("Add song to playlist error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
}

//removing the song from playlist :

export async function removeSongFromPlaylist(req, res) {
  try {
    const playlistId = Number(req.params.id);
    const songId = Number(req.params.songId);

    if (!playlistId || !songId) {
      return res.status(400).json({
        success: false,
        message: "Playlist ID and song ID are required"
      });
    }

    const playlist = await db.orm.public.Playlist
      .where({
        id: playlistId,
        userId: req.user.userId
      })
      .first();

    if (!playlist) {
      return res.status(404).json({
        success: false,
        message: "Playlist not found"
      });
    }

    const playlistSong = await db.orm.public.PlaylistSong
      .where({
        playlistId,
        songId
      })
      .first();

    if (!playlistSong) {
      return res.status(404).json({
        success: false,
        message: "Song is not in this playlist"
      });
    }

    await db.orm.public.PlaylistSong
      .where({
        playlistId,
        songId
      })
      .delete();

    return res.status(200).json({
      success: true,
      message: "Song removed from playlist successfully"
    });
  } catch (error) {
    console.error("Remove song from playlist error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
}

//renaming the existing playlist:
export async function updatePlaylist(req, res) {
  try {
    const playlistId = Number(req.params.id);
    const { name } = req.body;

    if (!playlistId) {
      return res.status(400).json({
        success: false,
        message: "Invalid playlist ID"
      });
    }

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Playlist name is required"
      });
    }

    const playlist = await db.orm.public.Playlist
      .where({
        id: playlistId,
        userId: req.user.userId
      })
      .first();

    if (!playlist) {
      return res.status(404).json({
        success: false,
        message: "Playlist not found"
      });
    }

    const updatedPlaylist = await db.orm.public.Playlist
      .where({
        id: playlistId
      })
      .update({
        name
      });

    return res.status(200).json({
      success: true,
      message: "Playlist updated successfully",
      playlist: updatedPlaylist
    });
  } catch (error) {
    console.error("Update playlist error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
}

// delete the playlist

export async function deletePlaylist(req, res) {
  try {
    const playlistId = Number(req.params.id);

    if (!playlistId) {
      return res.status(400).json({
        success: false,
        message: "Invalid playlist ID"
      });
    }

    const playlist = await db.orm.public.Playlist
      .where({
        id: playlistId,
        userId: req.user.userId
      })
      .first();

    if (!playlist) {
      return res.status(404).json({
        success: false,
        message: "Playlist not found"
      });
    }

    await db.orm.public.PlaylistSong
      .where({ playlistId })
      .delete();

    await db.orm.public.Playlist
      .where({ id: playlistId })
      .delete();

    return res.status(200).json({
      success: true,
      message: "Playlist deleted successfully"
    });
  } catch (error) {
    console.error("Delete playlist error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
}