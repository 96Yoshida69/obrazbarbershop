import React from "react";
import { useAudioSync } from "../../context/useAudioSync";
import "./MusicBar.scss";

export const MusicBar: React.FC = () => {
  const {
    currentTrack,
    isSongPlaying,
    isSongUnlockReady,
    hasError,
    toggleSong,
    prevTrack,
    nextTrack,
  } = useAudioSync();

  const labelText = hasError
    ? `Не найден: ${currentTrack.title}`
    : !isSongUnlockReady
    ? "Ждём конец видео..."
    : isSongPlaying
    ? `Играет: ${currentTrack.title}`
    : `Музыка: ${currentTrack.title}`;

  return (
    <aside className="music-bar" aria-label="Фоновый плеер">
      <div className="music-bar__pill">
        <button
          type="button"
          className="music-bar__nav"
          onClick={() => void prevTrack()}
          disabled={!isSongUnlockReady}
          aria-disabled={!isSongUnlockReady}
          aria-label="Предыдущий трек"
        >
          ‹
        </button>

        <button
          type="button"
          className="music-bar__btn"
          onClick={() => void toggleSong()}
          disabled={!isSongUnlockReady}
          aria-disabled={!isSongUnlockReady}
          aria-pressed={isSongPlaying}
        >
          <span
            className="music-bar__dot"
            data-active={isSongUnlockReady && isSongPlaying}
          />
          <span className="music-bar__label">{labelText}</span>
        </button>

        <button
          type="button"
          className="music-bar__nav"
          onClick={() => void nextTrack()}
          disabled={!isSongUnlockReady}
          aria-disabled={!isSongUnlockReady}
          aria-label="Следующий трек"
        >
          ›
        </button>
      </div>
    </aside>
  );
};
