import { useEffect, useRef, useState } from "react";

function MusicPlayer({ song, songs, onSongChange, artists }) {
  const audioRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);

  useEffect(() => {
    if (!song || !audioRef.current) {
      setIsPlaying(false);
      setCurrentTime(0);
      setDuration(0);
      return;
    }

    const audio = audioRef.current;

    audio.load();

    setCurrentTime(0);
    setDuration(0);

    audio
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        setIsPlaying(false);
      });
  }, [song]);

  function handlePlayPause() {
    if (!song || !audioRef.current) {
      return;
    }

    if (audioRef.current.paused) {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((error) => {
          console.error("Playback failed:", error);
        });
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }

  function handlePrevious() {
    if (!song || songs.length === 0) {
      return;
    }

    const currentIndex = songs.findIndex(
      (currentSong) => currentSong.id === song.id
    );

    if (currentIndex === 0) {
      onSongChange(songs[songs.length - 1]);
    } else {
      onSongChange(songs[currentIndex - 1]);
    }
  }

  function handleNext() {
    if (!song || songs.length === 0) {
      return;
    }

    const currentIndex = songs.findIndex(
      (currentSong) => currentSong.id === song.id
    );

    if (currentIndex === songs.length - 1) {
      onSongChange(songs[0]);
    } else {
      onSongChange(songs[currentIndex + 1]);
    }
  }

  function handleTimeUpdate() {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  }

  function handleLoadedMetadata() {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  }

  function handleSeek(event) {
    if (!song || !audioRef.current) {
      return;
    }

    const newTime = Number(event.target.value);

    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  }

  function handleVolumeChange(event) {
    const newVolume = Number(event.target.value);

    setVolume(newVolume);

    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  }

  function handleEnded() {
    if (!song || songs.length === 0) {
      return;
    }

    const currentIndex = songs.findIndex(
      (currentSong) => currentSong.id === song.id
    );

    if (currentIndex === songs.length - 1) {
      onSongChange(songs[0]);
    } else {
      onSongChange(songs[currentIndex + 1]);
    }
  }

  function formatTime(time) {
    if (!time || isNaN(time)) {
      return "0:00";
    }

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  }

  const artistName = song
    ? artists?.find(
        (artist) => artist.id === song.artistId
      )?.name || "Unknown Artist"
    : "";

  return (
    <div className="music-player">
      <div className="player-song-info">
        <div className="player-song-title">
          {song ? song.title : "No song playing"}
        </div>

        <div className="player-artist-name">
          {song
            ? artistName
            : "Choose a song to start listening"}
        </div>
      </div>

      <audio
        ref={audioRef}
        src={song?.audioUrl || ""}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
      />

      <div className="player-controls">
        <button
          className="player-control-button"
          onClick={handlePrevious}
          disabled={!song}
          title="Previous song"
        >
          ⏮
        </button>

        <button
          className="player-play-button"
          onClick={handlePlayPause}
          disabled={!song}
          title={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? "⏸" : "▶"}
        </button>

        <button
          className="player-control-button"
          onClick={handleNext}
          disabled={!song}
          title="Next song"
        >
          ⏭
        </button>
      </div>

      <div className="player-progress-section">
        <span>{formatTime(currentTime)}</span>

        <input
          className="player-progress"
          type="range"
          min="0"
          max={duration || 0}
          value={currentTime}
          onChange={handleSeek}
          disabled={!song}
        />

        <span>{formatTime(duration)}</span>
      </div>

      <div className="player-volume">
        <span>🔊</span>

        <input
          className="player-volume-range"
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolumeChange}
        />
      </div>
    </div>
  );
}

export default MusicPlayer;