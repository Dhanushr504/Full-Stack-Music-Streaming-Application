import { createContext, useContext, useState } from "react";

const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
  const [currentSong, setCurrentSong] = useState(null);
  const [playerSongs, setPlayerSongs] = useState([]);
  const [artists, setArtists] = useState([]);

  function playSong(song, queue) {
    setCurrentSong(song);
    setPlayerSongs(queue);
  }

  return (
    <PlayerContext.Provider
      value={{
        currentSong,
        setCurrentSong,
        playerSongs,
        setPlayerSongs,
        artists,
        setArtists,
        playSong,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  return useContext(PlayerContext);
}