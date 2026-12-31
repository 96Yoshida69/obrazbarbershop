import React, { useState } from "react";
import { BARBERSHOP_INFO } from "../../data/obrazData";
import { BookingButton } from "../../components/BookingButton/BookingButton";
import "./Location.scss";

export const Location: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const fullAddress = `${BARBERSHOP_INFO.address}, ${BARBERSHOP_INFO.city}`;
  const fullQuery = `${BARBERSHOP_INFO.brandName}, ${fullAddress}`;
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    fullQuery
  )}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      className="location"
      id="location"
      aria-labelledby="location-title"
    >
      <div className="location__inner">
        <div className="location__box">
          <div className="location__main">
            <span className="location__eyebrow">Где нас найти</span>
            <h2 id="location-title" className="location__title">
              Барбершоп {BARBERSHOP_INFO.brandName}
            </h2>
            <p className="location__address">{BARBERSHOP_INFO.address}</p>
            <p className="location__hint">
              Забронировать удобное время можно напрямую онлайн через расписание
              мастеров.
            </p>

            <div className="location__actions">
              <BookingButton label="Онлайн-запись" variant="primary" />
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="location__map-link"
              >
                Открыть на карте
              </a>
              <button
                type="button"
                className="location__copy-btn"
                onClick={handleCopyAddress}
              >
                {copied ? "Адрес скопирован" : "Скопировать адрес"}
              </button>
            </div>
          </div>

          <aside className="location__aside" aria-label="Информация о визите">
            <div className="location__meta-item">
              <span className="location__meta-label">Город</span>
              <span className="location__meta-value">
                {BARBERSHOP_INFO.city}
              </span>
            </div>
            <div className="location__meta-item">
              <span className="location__meta-label">Формат</span>
              <span className="location__meta-value">
                По записи · без звонков
              </span>
            </div>
            <div className="location__meta-item">
              <span className="location__meta-label">Сервис</span>
              <span className="location__meta-value">
                Стрижки, борода, камуфлирование
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
