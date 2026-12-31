import React, { useCallback, useEffect, useRef, useState } from "react";
import { BARBERSHOP_INFO } from "../../data/obrazData";
import { BookingButton } from "../../components/BookingButton/BookingButton";
import { useAudioSync } from "../../context/useAudioSync";
import "./Hero.scss";

interface HeroProps {
  videoSrc?: string;
}

export const Hero: React.FC<HeroProps> = ({
  videoSrc = "/videos/main-video.mp4",
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const registeredRef = useRef(false);
  const restartInProgressRef = useRef(false);

  const {
    registerVideoControls,
    notifyVideoEnded,
    hasVideoFinishedOnce,
    toggleVideoSound,
    videoMuted,
  } = useAudioSync();

  const [videoState, setVideoState] = useState<"loading" | "ready" | "error">(
    videoSrc ? "loading" : "error"
  );
  const [isPaused, setIsPaused] = useState(false);
  const [errorHint, setErrorHint] = useState("");

  const handleVideoReady = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    setVideoState("ready");
    setErrorHint("");

    if (!registeredRef.current) {
      registeredRef.current = true;
      registerVideoControls({
        setMuted: (muted) => {
          video.muted = muted;
        },
        restartLoop: async () => {
          restartInProgressRef.current = true;
          try {
            video.currentTime = 0;
            await video.play();
            setIsPaused(false);
          } finally {
            restartInProgressRef.current = false;
          }
        },
        play: async () => {
          await video.play();
        },
      });
    }
  }, [registerVideoControls]);

  useEffect(() => {
    registeredRef.current = false;
  }, [videoSrc]);

  useEffect(() => {
    return () => {
      registerVideoControls(null);
    };
  }, [registerVideoControls]);

  const resumePlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    setErrorHint("");

    video
      .play()
      .then(() => {
        setVideoState("ready");
        setIsPaused(false);
      })
      .catch(() => {
        setVideoState("ready");
        setIsPaused(true);
      });
  }, []);

  const handleEnded = useCallback(() => {
    const video = videoRef.current;

    if (!hasVideoFinishedOnce) {
      restartInProgressRef.current = true;
      notifyVideoEnded();
      return;
    }

    if (!video) return;
    restartInProgressRef.current = true;
    video.muted = true;
    video.currentTime = 0;
    void video
      .play()
      .then(() => {
        setIsPaused(false);
      })
      .finally(() => {
        restartInProgressRef.current = false;
      });
  }, [hasVideoFinishedOnce, notifyVideoEnded]);

  return (
    <section className="hero">
      <div
        className="hero__edge-glow hero__edge-glow--left"
        aria-hidden="true"
      />
      <div
        className="hero__edge-glow hero__edge-glow--right"
        aria-hidden="true"
      />

      <div className="hero__inner">
        <div className="hero__content">
          <div className="hero__topline">
            <span className="hero__eyebrow">
              {BARBERSHOP_INFO.city} · {BARBERSHOP_INFO.address}
            </span>
            {videoState === "ready" && (
              <span className="hero__live-pill">
                {isPaused ? "Видео на паузе" : "Видео-приветствие"}
              </span>
            )}
            {import.meta.env.DEV && videoState === "error" && errorHint && (
              <span className="hero__live-pill">{errorHint}</span>
            )}
          </div>

          <h1 className="hero__title">
            Характер в каждой детали <span>OBRAZ</span>
          </h1>
          <p className="hero__subtitle">
            Точные стрижки, оформление бороды и онлайн-запись в Altegio без
            звонков.
          </p>

          <div className="hero__actions">
            <BookingButton label="Онлайн-запись" variant="primary" />
            <a href="#barbers" className="booking-btn booking-btn--ghost">
              Выбрать мастера
            </a>
            {videoState === "ready" && isPaused && (
              <button
                type="button"
                className="booking-btn booking-btn--ghost"
                onClick={resumePlayback}
              >
                ▶ Запустить видео
              </button>
            )}
            {videoState === "ready" && (
              <button
                type="button"
                className="booking-btn booking-btn--ghost"
                onClick={() => void toggleVideoSound()}
              >
                {videoMuted ? "🔇 Звук видео" : "🔊 Выкл. звук"}
              </button>
            )}
          </div>
        </div>

        <div className="hero__media">
          <div className="hero__frame">
            <img
              src="/images/gallery/zal-12.jpg"
              alt="Зал барбершопа OBRAZ"
              className={`hero__poster ${
                videoState === "ready" && !isPaused
                  ? "hero__poster--hidden"
                  : ""
              }`}
            />

            {videoSrc && videoState !== "error" && (
              <video
                key={videoSrc}
                ref={videoRef}
                className={`hero__video ${
                  videoState === "ready" ? "hero__video--ready" : ""
                }`}
                muted
                playsInline
                preload="auto"
                poster="/images/gallery/zal-12.jpg"
                onLoadedMetadata={handleVideoReady}
                onCanPlay={handleVideoReady}
                onEnded={handleEnded}
                onPlay={() => {
                  restartInProgressRef.current = false;
                  setVideoState("ready");
                  setIsPaused(false);
                }}
                onPause={() => {
                  const video = videoRef.current;
                  if (restartInProgressRef.current || video?.ended) return;
                  setIsPaused(true);
                }}
                onError={() => {
                  const code = videoRef.current?.error?.code;
                  setVideoState("error");
                  setErrorHint(
                    code === 4
                      ? "Кодек не поддержан (нужен H.264 MP4)"
                      : `Файл не найден (${videoSrc})`
                  );
                }}
              >
                <source src={videoSrc} type="video/mp4" />
              </video>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
