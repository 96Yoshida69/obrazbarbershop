import React, { useState } from "react";
import { BARBERS } from "../../data/obrazData";
import { formatReviewsCount, toDativeName } from "../../utils/pluralize";
import "./Barbers.scss";

const FALLBACK_PHOTO = "/images/gallery/main-photo.jpg";

export const Barbers: React.FC = () => {
  const [brokenPhotos, setBrokenPhotos] = useState<Record<string, boolean>>({});

  return (
    <section className="barbers" id="barbers">
      <div className="barbers__inner">
        <div className="barbers__header">
          <span className="barbers__eyebrow">Команда OBRAZ</span>
          <h2 className="barbers__title">Мастера своего дела</h2>
        </div>

        <div className="barbers__grid">
          {BARBERS.map((barber) => {
            const isUnavailable = Boolean(barber.isUnavailable);
            const imgSrc = brokenPhotos[barber.id]
              ? FALLBACK_PHOTO
              : barber.photo;
            const ctaLabel = `Записаться к ${toDativeName(barber.name)}`;

            return (
              <article
                key={barber.id}
                aria-disabled={isUnavailable}
                className={`barbers__card ${
                  barber.isPreferred && !isUnavailable
                    ? "barbers__card--lead"
                    : ""
                } ${isUnavailable ? "barbers__card--unavailable" : ""}`}
              >
                {isUnavailable ? (
                  <span className="barbers__badge barbers__badge--muted">
                    {barber.unavailableNote ?? "В отпуске"}
                  </span>
                ) : (
                  barber.isPreferred && (
                    <span className="barbers__badge">Топ-выбор</span>
                  )
                )}

                <div className="barbers__photo-wrap">
                  <img
                    src={imgSrc}
                    alt={`${barber.name} — ${barber.role}`}
                    loading="lazy"
                    decoding="async"
                    onError={() =>
                      setBrokenPhotos((prev) => ({
                        ...prev,
                        [barber.id]: true,
                      }))
                    }
                  />
                </div>

                <div className="barbers__body">
                  <span className="barbers__role">{barber.role}</span>
                  <h3 className="barbers__name">{barber.name}</h3>
                  <p className="barbers__meta">
                    ★ {barber.rating.toFixed(1)} ·{" "}
                    {formatReviewsCount(barber.reviewsCount)}
                  </p>

                  {isUnavailable ? (
                    <button
                      type="button"
                      className="barbers__cta barbers__cta--muted"
                      disabled
                      aria-disabled="true"
                    >
                      {ctaLabel}
                    </button>
                  ) : (
                    <a
                      href={barber.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="barbers__cta"
                    >
                      {ctaLabel}
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
