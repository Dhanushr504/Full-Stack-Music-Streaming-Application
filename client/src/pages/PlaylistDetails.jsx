import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../services/api";
import Sidebar from "../components/Sidebar";
import { usePlayer } from "../context/PlayerContext";

function PlaylistDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [playlist, setPlaylist] = useState(null);
  const [songs, setSongs] = useState([]);
  const [playlistName, setPlaylistName] = useState("");

  const { setCurrentSong, setPlayerSongs } = usePlayer();

  useEffect(() => {
    async function loadPlaylist() {
      try {
        const data = await apiRequest(`/playlists/${id}`);

        console.log("PLAYLIST RESPONSE:", data);

        setPlaylist(data.playlist);
        setPlaylistName(data.playlist.name);
        setSongs(data.songs || []);
      } catch (error) {
        console.error("Failed to load playlist:", error);
      }
    }

    loadPlaylist();
  }, [id]);

  async function updatePlaylistName(event) {
    event.preventDefault();

    if (!playlistName.trim()) {
      return;
    }

    try {
      const data = await apiRequest(`/playlists/${id}`, {
        method: "PUT",
        body: JSON.stringify({
          name: playlistName.trim(),
        }),
      });

      setPlaylist(data.playlist);
      setPlaylistName(data.playlist.name);
    } catch (error) {
      console.error("Failed to update playlist:", error);
    }
  }

  async function removeSong(songId) {
    try {
      await apiRequest(
        `/playlists/${id}/songs/${songId}`,
        {
          method: "DELETE",
        }
      );

      setSongs((currentSongs) =>
        currentSongs.filter(
          (currentSong) => currentSong.id !== songId
        )
      );
    } catch (error) {
      console.error(
        "Failed to remove song from playlist:",
        error
      );
    }
  }

  async function deletePlaylist() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this playlist?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await apiRequest(`/playlists/${id}`, {
        method: "DELETE",
      });

      navigate("/playlists");
    } catch (error) {
      console.error(
        "Failed to delete playlist:",
        error
      );
    }
  }

  function playSong(song) {
    setPlayerSongs(songs);
    setCurrentSong(song);
  }

  if (!playlist) {
    return (
      <div className="app-layout">
        <Sidebar />

        <main className="content-page">
          <p>Loading playlist...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="content-page">
        <section className="page-header">
          <p className="page-label">PLAYLIST</p>

          <h1>{playlist.name}</h1>

          <p>
            {songs.length}{" "}
            {songs.length === 1 ? "song" : "songs"}
          </p>
        </section>

        <hr />

        <section className="playlist-edit-section">
          <h2>Playlist Settings</h2>

          <form
            className="playlist-form"
            onSubmit={updatePlaylistName}
          >
            <input
              type="text"
              value={playlistName}
              onChange={(event) =>
                setPlaylistName(event.target.value)
              }
            />

            <button type="submit">
              Rename Playlist
            </button>
          </form>
        </section>

        <section className="playlist-songs-section">
          <div className="section-heading">
            <h2>Songs</h2>

            <span>
              {songs.length} songs
            </span>
          </div>

          {songs.length === 0 ? (
            <div className="empty-state">
              <h2>No songs in this playlist yet.</h2>

              <p>
                Add songs from the Home page.
              </p>

              <button
                onClick={() => navigate("/")}
              >
                Browse Songs
              </button>
            </div>
          ) : (
            <div className="song-grid">
              {songs.map((song) => (
                <article
                  className="song-card"
                  key={song.id}
                >
                  <div className="song-card-number">
                    #{song.id}
                  </div>

                  <h3>{song.title}</h3>

                  <p>
                    Artist ID: {song.artistId}
                  </p>

                  <p>
                    Duration: {song.duration} seconds
                  </p>

                  <div className="song-actions">
                    <button
                      className="play-button"
                      onClick={() => playSong(song)}
                    >
                      ▶ Play
                    </button>

                    <button
                      onClick={() =>
                        removeSong(song.id)
                      }
                    >
                      Remove from Playlist
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <hr />

        <div className="playlist-page-actions">
          <button
            onClick={() => navigate("/playlists")}
          >
            Back to Playlists
          </button>

          <button onClick={deletePlaylist}>
            Delete Playlist
          </button>
        </div>
      </main>
    </div>
  );
}

export default PlaylistDetails;