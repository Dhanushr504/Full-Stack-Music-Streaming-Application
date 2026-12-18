import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../services/api";
import Sidebar from "../components/Sidebar";
import { usePlayer } from "../context/PlayerContext";

function Library() {
  const [favoriteSongs, setFavoriteSongs] = useState([]);
  const [artists, setArtists] = useState([]);
  const [albums, setAlbums] = useState([]);

  const navigate = useNavigate();
  const { setCurrentSong, setPlayerSongs } = usePlayer();

  useEffect(() => {
    async function loadLibraryData() {
      try {
        const favoritesData = await apiRequest("/favorites");
        setFavoriteSongs(favoritesData.songs || []);

        const artistsData = await apiRequest("/artists");
        setArtists(artistsData.artists || []);

        const albumsData = await apiRequest("/albums");
        setAlbums(albumsData.albums || []);
      } catch (error) {
        console.error("Failed to load library:", error);
        localStorage.removeItem("token");
        navigate("/login");
      }
    }

    loadLibraryData();
  }, [navigate]);

  function getArtistName(artistId) {
    const artist = artists.find(
      (artist) => artist.id === artistId
    );

    return artist ? artist.name : "Unknown Artist";
  }

  function getAlbumTitle(albumId) {
    if (!albumId) {
      return "Single";
    }

    const album = albums.find(
      (album) => album.id === albumId
    );

    return album ? album.title : "Unknown Album";
  }

  async function removeFavorite(songId) {
    try {
      await apiRequest(`/favorites/${songId}`, {
        method: "DELETE",
      });

      setFavoriteSongs((currentSongs) =>
        currentSongs.filter(
          (song) => song.id !== songId
        )
      );
    } catch (error) {
      console.error("Failed to remove favorite:", error);
    }
  }

  function playSong(song) {
    setPlayerSongs(favoriteSongs);
    setCurrentSong(song);
  }

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="content-page">
        <section className="page-header">
          <p className="page-label">YOUR MUSIC</p>
          <h1>Your Library</h1>
        </section>

        <hr />

        {favoriteSongs.length === 0 ? (
          <section className="empty-state">
            <h2>No favorite songs yet.</h2>
            <p>
              Go to Home and add songs to your favorites.
            </p>

            <button onClick={() => navigate("/")}>
              Browse Songs
            </button>
          </section>
        ) : (
          <section className="library-section">
            <div className="section-heading">
              <h2>Favorite Songs</h2>
              <span>{favoriteSongs.length} songs</span>
            </div>

            <div className="song-grid">
              {favoriteSongs.map((song) => (
                <article
                  className="song-card"
                  key={song.id}
                >
                  <div className="song-card-number">
                    #{song.id}
                  </div>

                  <h3>{song.title}</h3>

                  <p>
                    Artist: {getArtistName(song.artistId)}
                  </p>

                  <p>
                    Album: {getAlbumTitle(song.albumId)}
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
                        removeFavorite(song.id)
                      }
                    >
                      ♥ Remove Favorite
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default Library;