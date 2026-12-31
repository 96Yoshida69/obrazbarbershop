import { createContext, useContext } from "react";
import { MUSIC_TRACKS } from "./audioTracks";

export type MusicTrack = (typeof MUSIC_TRACKS)[number];

export interface VideoAudioControls {
  setMuted: (muted: boolean) => void;
  restartLoop: () => Promise<void>;
  play: () => Promise<void>;
}

export interface AudioSyncContextValue {
  tracks: readonly MusicTrack[];
  currentTrack: MusicTrack;
  trackIndex: number;
  isSongPlaying: boolean;
  isSongUnlockReady: boolean;
  hasVideoFinishedOnce: boolean;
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

export function useAudioSync(): AudioSyncContextValue {
  const ctx = useContext(AudioSyncContext);
  if (!ctx) {
    throw new Error("useAudioSync must be used inside AudioSyncProvider");
  }
  return ctx;
}
