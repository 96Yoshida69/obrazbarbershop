import { createContext, useContext } from "react";
import type { Track } from "./audioTracks";

export interface VideoAudioControls {
  setMuted: (muted: boolean) => void;
  play: () => Promise<void>;
  restartLoop: () => Promise<void>;
}

export interface AudioSyncContextValue {
  tracks: Track[];
  currentTrack: Track;
  trackIndex: number;
  isSongPlaying: boolean;
  isSongUnlockReady: boolean;
  hasError: boolean;
  videoMuted: boolean;
  registerVideoControls: (controls: VideoAudioControls | null) => void;
  notifyVideoEnded: () => void;
  toggleVideoSound: () => Promise<void>;
  toggleSong: () => Promise<void>;
  selectTrack: (index: number) => Promise<void>;
  nextTrack: () => Promise<void>;
  prevTrack: () => Promise<void>;
}

export const AudioSyncContext = createContext<AudioSyncContextValue | null>(
  null
);

export const useAudioSync = (): AudioSyncContextValue => {
  const ctx = useContext(AudioSyncContext);
  if (!ctx) {
    throw new Error("useAudioSync must be used inside AudioSyncProvider");
  }
  return ctx;
};
