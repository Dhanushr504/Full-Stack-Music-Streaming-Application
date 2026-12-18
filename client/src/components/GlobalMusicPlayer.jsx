import MusicPlayer from "./MusicPlayer";
import { usePlayer } from "../context/PlayerContext";

function GlobalMusicPlayer() {
  const {
    currentSong,
    playerSongs,
    setCurrentSong,
    artists,
  } = usePlayer();

  return (
    <MusicPlayer
      song={currentSong}
      songs={playerSongs}
      onSongChange={setCurrentSong}
      artists={artists}
    />
  );
}


export default GlobalMusicPlayer;