import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../services/api";
import Sidebar from "../components/Sidebar";
import { usePlayer } from "../context/PlayerContext";

function Home() {
  const [user, setUser] = useState(null);
  const [songs, setSongs] = useState([]);
  const [artists, setArtists] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [favoriteSongs, setFavoriteSongs] = useState([]);
  const [playlists, setPlaylists] = useState([]);

  const {
    setCurrentSong,
    setPlayerSongs,
    setArtists: setArtistsContext,
  } = usePlayer();

  const navigate = useNavigate();

  useEffect(() => {
    async function loadHomeData() {
      try {
        const userData = await apiRequest("/users/me");
        setUser(userData.user);

        const songsData = await apiRequest("/songs");
        setSongs(songsData.songs);
        setPlayerSongs(songsData.songs);

        const artistsData = await apiRequest("/artists");
        setArtists(artistsData.artists);
        setArtistsContext(artistsData.artists);

        const albumsData = await apiRequest("/albums");
        setAlbums(albumsData.albums);

        const playlistsData = await apiRequest("/playlists");
        setPlaylists(playlistsData.playlists || []);

        await loadFavorites();
      } catch (error) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    }

    loadHomeData();
  }, [navigate]);

  function handleLogout() {
    setCurrentSong(null);
    setPlayerSongs([]);
    localStorage.removeItem("token");
    navigate("/login");
  }

  async function handleSearch(event) {
    event.preventDefault();

    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      const data = await apiRequest(
        `/songs/search?query=${encodeURIComponent(searchQuery)}`
      );

      setSearchResults(data.songs || []);
    } catch (error) {
      console.error("Search failed:", error);
      setSearchResults([]);
    }
  }

  async function loadFavorites() {
    try {
      const data = await apiRequest("/favorites");
      setFavoriteSongs(data.songs || []);
    } catch (error) {
      console.error("Failed to load favorites:", error);
    }
  }

  async function toggleFavorite(songId) {
    const isFavorite = favoriteSongs.some(
      (song) => song.id === songId
    );

    try {
      if (isFavorite) {
        await apiRequest(`/favorites/${songId}`, {
          method: "DELETE",
        });
      } else {
        await apiRequest("/favorites", {
          method: "POST",
          body: JSON.stringify({ songId }),
        });
      }

      await loadFavorites();
    } catch (error) {
      console.error("Favorite update failed:", error);
    }
  }

  async function addSongToPlaylist(playlistId, songId) {
    if (!playlistId) {
      return;
    }

    try {
      await apiRequest(`/playlists/${playlistId}/songs`, {
        method: "POST",
        body: JSON.stringify({
          songId,
        }),
      });

      alert("Song added to playlist");
    } catch (error) {
      console.error("Failed to add song to playlist:", error);
      alert(error.message);
    }
  }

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

  function playSong(song) {
    setPlayerSongs(songs);
    setCurrentSong(song);
  }

  if (!user) {
    return <p className="loading-message">Loading...</p>;
  }

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="home-page">
        <section className="welcome-section">
          <div>
            <p className="page-label">YOUR MUSIC</p>

            <h1>Spotify Clone</h1>

            <h2>
              Welcome,{" "}
              {user.name || user.username || "User"}
            </h2>

            <p>{user.email}</p>
          </div>

          <button
            className="logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>
        </section>

        <hr />

        <section className="search-section">
          <h2>Search</h2>

          <form
            className="search-form"
            onSubmit={handleSearch}
          >
            <input
              type="text"
              placeholder="Search songs..."
              value={searchQuery}
              onChange={(event) =>
                setSearchQuery(event.target.value)
              }
            />

            <button type="submit">
              Search
            </button>
          </form>
        </section>
        {searchQuery.trim() && (
          <section className="song-section">
            <div className="section-heading">
              <h2>Search Results</h2>
              <span>{searchResults.length} songs</span>
            </div>

            {searchResults.length === 0 ? (
              <div className="empty-state">
                <h2>No songs found.</h2>

                <p>
                  Try searching with a different song name.
                </p>
              </div>
            ) : (
              <div className="song-grid">
                {searchResults.map((song) => (
                  <article
                    className="song-card"
                    key={song.id}
                  >
                    <div className="song-card-number">
                      #{song.id}
                    </div>

                    <h3>{song.title}</h3>

                    <p>{getArtistName(song.artistId)}</p>

                    <p>{getAlbumTitle(song.albumId)}</p>

                    <button
                      className="play-button"
                      onClick={() => playSong(song)}
                    >
                      ▶ Play
                    </button>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        <section className="song-section">
          <div className="section-heading">
            <h2>All Songs</h2>
            <span>{songs.length} songs</span>
          </div>

          {songs.length === 0 ? (
            <p>No songs available.</p>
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
                        toggleFavorite(song.id)
                      }
                    >
                      {favoriteSongs.some(
                        (favorite) =>
                          favorite.id === song.id
                      )
                        ? "♥ Remove"
                        : "♡ Favorite"}
                    </button>

                    <select
                      defaultValue=""
                      onChange={(event) =>
                        addSongToPlaylist(
                          event.target.value,
                          song.id
                        )
                      }
                    >
                      <option value="">
                        Add to playlist
                      </option>

                      {playlists.map((playlist) => (
                        <option
                          key={playlist.id}
                          value={playlist.id}
                        >
                          {playlist.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Home;