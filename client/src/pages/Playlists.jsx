import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../services/api";
import Sidebar from "../components/Sidebar";

function Playlists() {
  const [playlists, setPlaylists] = useState([]);
  const [playlistName, setPlaylistName] = useState("");

  const navigate = useNavigate();

  async function createPlaylist(event) {
    event.preventDefault();

    if (!playlistName.trim()) {
      return;
    }

    try {
      const data = await apiRequest("/playlists", {
        method: "POST",
        body: JSON.stringify({
          name: playlistName.trim(),
        }),
      });

      setPlaylists((currentPlaylists) => [
        ...currentPlaylists,
        data.playlist,
      ]);

      setPlaylistName("");
    } catch (error) {
      console.error("Failed to create playlist:", error);
    }
  }

  useEffect(() => {
    async function loadPlaylists() {
      try {
        const data = await apiRequest("/playlists");
        setPlaylists(data.playlists || []);
      } catch (error) {
        console.error("Failed to load playlists:", error);

        localStorage.removeItem("token");
        navigate("/login");
      }
    }

    loadPlaylists();
  }, [navigate]);

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="content-page">
        <section className="page-header">
          <p className="page-label">YOUR MUSIC</p>

          <h1>Your Playlists</h1>

          <p>Create and manage your playlists.</p>
        </section>

        <hr />

        <section className="create-playlist-section">
          <h2>Create Playlist</h2>

          <form
            className="playlist-form"
            onSubmit={createPlaylist}
          >
            <input
              type="text"
              placeholder="Playlist name"
              value={playlistName}
              onChange={(event) =>
                setPlaylistName(event.target.value)
              }
            />

            <button type="submit">
              Create Playlist
            </button>
          </form>
        </section>

        <section className="playlist-section">
          <div className="section-heading">
            <h2>Your Playlists</h2>

            <span>
              {playlists.length} playlists
            </span>
          </div>

          {playlists.length === 0 ? (
            <div className="empty-state">
              <h2>No playlists yet.</h2>

              <p>
                Create your first playlist to get started.
              </p>
            </div>
          ) : (
            <div className="playlist-grid">
              {playlists.map((playlist) => (
                <article
                  className="playlist-card"
                  key={playlist.id}
                >
                  <div className="playlist-card-number">
                    #{playlist.id}
                  </div>

                  <h3>{playlist.name}</h3>

                  <p>
                    Playlist ID: {playlist.id}
                  </p>

                  <button
                    onClick={() =>
                      navigate(
                        `/playlists/${playlist.id}`
                      )
                    }
                  >
                    Open Playlist
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Playlists;