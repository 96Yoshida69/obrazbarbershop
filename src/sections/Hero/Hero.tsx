import React, { useCallback, useRef, useState } from "react";
import { BARBERSHOP_INFO } from "../../data/obrazData";
import { BookingButton } from "../../components/BookingButton/BookingButton";
import "./Hero.scss";

interface HeroProps {
  videoSrc?: string;
}

export const Hero: React.FC<HeroProps> = ({
  videoSrc = "/videos/main-video.mp4",
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoState, setVideoState] = useState<"loading" | "ready" | "error">(
    videoSrc ? "loading" : "error"
  );
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [errorHint, setErrorHint] = useState("");

  const startPlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    setIsMuted(true);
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

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);

    if (!nextMuted) {
      video
        .play()
        .then(() => setIsPaused(false))
        .catch(() => {});
    }
  };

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
                onClick={startPlayback}
              >
                ▶ Запустить видео
              </button>
            )}
            {videoState === "ready" && (
              <button
                type="button"
                className="booking-btn booking-btn--ghost"
                onClick={toggleSound}
              >
                {isMuted ? "🔇 Звук видео" : "🔊 Выкл. звук"}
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
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster="/images/gallery/zal-12.jpg"
                onLoadedMetadata={startPlayback}
                onCanPlay={startPlayback}
                onPlay={() => {
                  setVideoState("ready");
                  setIsPaused(false);
                }}
                onPause={() => setIsPaused(true)}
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
