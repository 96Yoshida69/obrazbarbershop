import React, { useEffect, useRef, useState } from "react";
import "./MusicBar.scss";

interface Track {
  id: string;
  title: string;
  src: string;
}

const TRACKS: Track[] = [
  {
    id: "worth-it",
    title: "Fifth Harmony — Worth It",
    src: "/audio/Fifth Harmony, Kid Ink - Worth It.mp3",
  },
  {
    id: "talk-dirty",
    title: "Jason Derulo — Talk Dirty",
    src: "/audio/Jason Derulo и 2 Chainz - Talk Dirty.mp3",
  },
  {
    id: "gdfr",
    title: "Flo Rida — GDFR",
    src: "/audio/Flo Rida - GDFR (feat. Sage The Gemini & Lookas).mp3",
  },
];

export const MusicBar: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  const currentTrack = TRACKS[trackIndex];
  const encodedSrc = encodeURI(currentTrack.src);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.28;
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !isPlaying) return;

    audio
      .play()
      .then(() => {
        setHasError(false);
      })
      .catch(() => {
        setIsPlaying(false);
        setHasError(true);
      });
  }, [trackIndex, isPlaying]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => {
          setHasError(false);
          setIsPlaying(true);
        })
        .catch(() => setHasError(true));
    }
  };

  const handleNext = () => {
    setHasError(false);
    setTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const handlePrev = () => {
    setHasError(false);
    setTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  return (
    <aside className="music-bar" aria-label="Фоновый плеер">
      <audio
        ref={audioRef}
        src={encodedSrc}
        preload="none"
        onEnded={handleNext}
        onError={() => {
          setIsPlaying(false);
          setHasError(true);
        }}
      />

      <div className="music-bar__pill">
        <button
          type="button"
          className="music-bar__nav"
          onClick={handlePrev}
          aria-label="Предыдущий трек"
        >
          ‹
        </button>

        <button
          type="button"
          className="music-bar__btn"
          onClick={togglePlay}
          aria-pressed={isPlaying}
        >
          <span className="music-bar__dot" data-active={isPlaying} />
          <span className="music-bar__label">
            {hasError
              ? `Не найден: ${currentTrack.title}`
              : isPlaying
              ? `Играет: ${currentTrack.title}`
              : `Музыка: ${currentTrack.title}`}
          </span>
        </button>

        <button
          type="button"
          className="music-bar__nav"
          onClick={handleNext}
          aria-label="Следующий трек"
        >
          ›
        </button>
      </div>
    </aside>
  );
};
