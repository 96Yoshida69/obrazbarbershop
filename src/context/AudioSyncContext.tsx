import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { MUSIC_TRACKS } from "./audioTracks";
import { AudioSyncContext, type VideoAudioControls } from "./useAudioSync";

const TARGET_VOLUME = 0.28;
const FADE_MS = 1800;

export const AudioSyncProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const videoControlsRef = useRef<VideoAudioControls | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const fadingOutRef = useRef(false);
  const hasVideoFinishedOnceRef = useRef(false);
  const handoverInProgressRef = useRef(false);

  const [trackIndex, setTrackIndex] = useState(0);
  const [isSongPlaying, setIsSongPlaying] = useState(false);
  const [isSongUnlockReady, setIsSongUnlockReady] = useState(false);
  const [hasVideoFinishedOnce, setHasVideoFinishedOnce] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [videoMuted, setVideoMuted] = useState(false);

  const currentTrack = MUSIC_TRACKS[trackIndex];

  const clearFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
    fadingOutRef.current = false;
  }, []);

  const fadeVolume = useCallback(
    (
      audio: HTMLAudioElement,
      from: number,
      to: number,
      ms: number,
      onDone?: () => void
    ) => {
      clearFade();
      const start = performance.now();
      audio.volume = from;

      const step = (now: number) => {
        const p = Math.min(1, (now - start) / ms);
        audio.volume = from + (to - from) * p;
        if (p < 1) {
          fadeRafRef.current = requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
          onDone?.();
        }
      };

      fadeRafRef.current = requestAnimationFrame(step);
    },
    [clearFade]
  );

  const pauseSong = useCallback(() => {
    clearFade();
    const audio = audioRef.current;
    if (audio) audio.pause();
    setIsSongPlaying(false);
  }, [clearFade]);

  const muteVideoHard = useCallback(() => {
    videoControlsRef.current?.setMuted(true);
    setVideoMuted(true);
  }, []);

  const playSongAt = useCallback(
    async (index: number, forceRestart = false) => {
      const audio = audioRef.current;
      if (!audio || MUSIC_TRACKS.length === 0) return;

      clearFade();
      muteVideoHard();
      setHasError(false);

      const safeIndex =
        ((index % MUSIC_TRACKS.length) + MUSIC_TRACKS.length) %
        MUSIC_TRACKS.length;
      const encodedPath = encodeURI(MUSIC_TRACKS[safeIndex].src);
      const nextUrl = new URL(encodedPath, window.location.origin).href;
      const isSameTrack = audio.src === nextUrl;

      setTrackIndex(safeIndex);
      audio.muted = false;
      audio.preload = "auto";

      if (!isSameTrack || forceRestart) {
        audio.src = encodedPath;
        audio.currentTime = 0;
        audio.load();
      }

      audio.volume = 0.02;
      try {
        await audio.play();
        setIsSongPlaying(true);
        fadeVolume(audio, audio.volume, TARGET_VOLUME, FADE_MS);
      } catch {
        setIsSongPlaying(false);
        setHasError(true);
      }
    },
    [clearFade, fadeVolume, muteVideoHard]
  );

  const enableVideoSound = useCallback(async () => {
    const controls = videoControlsRef.current;
    if (!controls) return;

    // Приоритет у видео: гасим песню и разрешаем повторную эстафету после этого круга
    pauseSong();
    hasVideoFinishedOnceRef.current = false;
    handoverInProgressRef.current = false;
    setHasVideoFinishedOnce(false);
    controls.setMuted(false);
    setVideoMuted(false);
    await controls.play().catch(() => {});
  }, [pauseSong]);

  const toggleVideoSound = useCallback(async () => {
    if (videoMuted) {
      await enableVideoSound();
    } else {
      muteVideoHard();
    }
  }, [videoMuted, enableVideoSound, muteVideoHard]);

  const toggleSong = useCallback(async () => {
    if (!isSongUnlockReady) return;
    if (isSongPlaying) {
      pauseSong();
    } else {
      await playSongAt(trackIndex, false);
    }
  }, [isSongUnlockReady, isSongPlaying, pauseSong, playSongAt, trackIndex]);

  const notifyVideoEnded = useCallback(() => {
    if (hasVideoFinishedOnceRef.current || handoverInProgressRef.current) {
      return;
    }
    handoverInProgressRef.current = true;
    hasVideoFinishedOnceRef.current = true;
    setHasVideoFinishedOnce(true);
    setIsSongUnlockReady(true);

    const controls = videoControlsRef.current;
    if (controls) {
      controls.setMuted(true);
      setVideoMuted(true);
    }

    void (async () => {
      try {
        await playSongAt(trackIndex, false);
      } finally {
        if (controls) {
          controls.setMuted(true);
          setVideoMuted(true);
          await controls.restartLoop().catch(() => {});
        }
        handoverInProgressRef.current = false;
      }
    })();
  }, [playSongAt, trackIndex]);

  const registerVideoControls = useCallback(
    (controls: VideoAudioControls | null) => {
      videoControlsRef.current = controls;
      if (!controls) return;

      hasVideoFinishedOnceRef.current = false;
      setHasVideoFinishedOnce(false);
      handoverInProgressRef.current = false;
      setIsSongUnlockReady(false);
      pauseSong();
      controls.setMuted(false);

      const unlock = async () => {
        if (hasVideoFinishedOnceRef.current) return;
        if (audioRef.current && !audioRef.current.paused) return;
        controls.setMuted(false);
        setVideoMuted(false);
        await controls.play().catch(() => {});
      };

      void (async () => {
        try {
          await controls.play();
          setVideoMuted(false);
        } catch {
          controls.setMuted(true);
          setVideoMuted(true);
          await controls.play().catch(() => {});
          window.addEventListener("pointerdown", unlock, { once: true });
          window.addEventListener("keydown", unlock, { once: true });
        }
      })();
    },
    [pauseSong]
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => {
      if (
        !isSongPlaying ||
        fadingOutRef.current ||
        !Number.isFinite(audio.duration)
      ) {
        return;
      }
      const leftMs = (audio.duration - audio.currentTime) * 1000;
      if (leftMs <= FADE_MS && leftMs > 0) {
        fadingOutRef.current = true;
        fadeVolume(audio, audio.volume, 0, leftMs, () => {
          void playSongAt(trackIndex + 1, true);
        });
      }
    };

    const onEnded = () => {
      if (!fadingOutRef.current) {
        void playSongAt(trackIndex + 1, true);
      }
    };

    const onError = () => {
      setIsSongPlaying(false);
      setHasError(true);
    };

    const onPause = () => {
      if (!fadingOutRef.current) {
        setIsSongPlaying(false);
      }
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);
    audio.addEventListener("pause", onPause);
    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
      audio.removeEventListener("pause", onPause);
    };
  }, [isSongPlaying, trackIndex, playSongAt, fadeVolume]);

  return (
    <AudioSyncContext.Provider
      value={{
        tracks: MUSIC_TRACKS,
        currentTrack,
        trackIndex,
        isSongPlaying,
        isSongUnlockReady,
        hasVideoFinishedOnce,
        hasError,
        videoMuted,
        registerVideoControls,
        notifyVideoEnded,
        toggleVideoSound,
        toggleSong,
        selectTrack: (i) => {
          if (!isSongUnlockReady) return Promise.resolve();
          return playSongAt(i, true);
        },
        nextTrack: () => {
          if (!isSongUnlockReady) return Promise.resolve();
          return playSongAt(trackIndex + 1, true);
        },
        prevTrack: () => {
          if (!isSongUnlockReady) return Promise.resolve();
          return playSongAt(trackIndex - 1, true);
        },
      }}
    >
      <audio ref={audioRef} preload="metadata" />
      {children}
    </AudioSyncContext.Provider>
  );
};
