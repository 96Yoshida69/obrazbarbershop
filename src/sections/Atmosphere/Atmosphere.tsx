import React, { useEffect, useMemo, useState } from "react";
import { GALLERY_ITEMS } from "../../data/obrazData";
import type { GalleryItem } from "../../types/barbershop";
import "./Atmosphere.scss";

function seededShuffle(items: GalleryItem[], seedKey: string): GalleryItem[] {
  const arr = [...items];
  let seed = 0;
  for (let i = 0; i < seedKey.length; i += 1) {
    seed = (seed * 31 + seedKey.charCodeAt(i)) >>> 0;
  }

  for (let i = arr.length - 1; i > 0; i -= 1) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const Atmosphere: React.FC = () => {
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const [activeTag, setActiveTag] = useState<"Все" | GalleryItem["tag"]>("Все");
  const [shuffleRound, setShuffleRound] = useState(1);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  const tags: Array<"Все" | GalleryItem["tag"]> = [
    "Все",
    "Зал",
    "Стрижки",
    "Детали",
  ];

  const filteredItems = useMemo(() => {
    const base =
      activeTag === "Все"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.tag === activeTag);
    return seededShuffle(base, `${activeTag}-${shuffleRound}`);
  }, [activeTag, shuffleRound]);

  const openableItems = filteredItems.filter((item) => !failedIds[item.id]);
  const activeItem = activeIndex !== null ? openableItems[activeIndex] : null;

  useEffect(() => {
    if (activeItem || filteredItems.length <= 1) return;

    const timer = window.setInterval(() => {
      setSpotlightIndex((prev) => (prev + 1) % filteredItems.length);
    }, 2200);

    return () => window.clearInterval(timer);
  }, [activeItem, filteredItems.length]);

  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % openableItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + openableItems.length) % openableItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeItem, openableItems.length]);

  return (
    <section className="atmosphere" id="atmosphere">
      <div className="atmosphere__inner">
        <div className="atmosphere__header">
          <div>
            <span className="atmosphere__eyebrow">Пространство и работы</span>
            <h2 className="atmosphere__title">Атмосфера зала OBRAZ</h2>
          </div>

          <div className="atmosphere__controls">
            <div
              className="atmosphere__filters"
              role="group"
              aria-label="Фильтр галереи"
            >
              {tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`atmosphere__filter ${
                    activeTag === tag ? "atmosphere__filter--active" : ""
                  }`}
                  onClick={() => {
                    setActiveTag(tag);
                    setSpotlightIndex(0);
                    setActiveIndex(null);
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="atmosphere__shuffle"
              onClick={() => {
                setShuffleRound((r) => r + 1);
                setSpotlightIndex(0);
                setActiveIndex(null);
              }}
            >
              ↻ Перемешать
            </button>
          </div>
        </div>

        <div className="atmosphere__bento">
          {filteredItems.map((item, idx) => {
            const isFailed = Boolean(failedIds[item.id]);
            const isSpotlight =
              !activeItem &&
              !isFailed &&
              idx === spotlightIndex % filteredItems.length;
            const spanClass =
              activeTag === "Все" && shuffleRound === 1 && item.span
                ? `atmosphere__slot--${item.span}`
                : "";

            return (
              <div
                key={item.id}
                className={`atmosphere__slot ${spanClass} ${
                  isSpotlight ? "atmosphere__slot--spotlight" : ""
                }`}
              >
                <figure
                  className={`atmosphere__card ${
                    isFailed ? "atmosphere__card--broken" : ""
                  }`}
                >
                  {isFailed ? (
                    <div className="atmosphere__fallback">
                      <span>Не загрузилось: {item.caption}</span>
                      <code>{item.src}</code>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="atmosphere__btn"
                      onClick={() => {
                        const openIdx = openableItems.findIndex(
                          (v) => v.id === item.id
                        );
                        setActiveIndex(openIdx >= 0 ? openIdx : null);
                      }}
                      aria-label={`Открыть фото: ${item.alt}`}
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        decoding="async"
                        onError={() =>
                          setFailedIds((prev) => ({ ...prev, [item.id]: true }))
                        }
                      />
                    </button>
                  )}

                  {!isFailed && (
                    <figcaption className="atmosphere__meta">
                      <span className="atmosphere__caption">
                        {item.caption}
                      </span>
                      <span className="atmosphere__tag">{item.tag}</span>
                    </figcaption>
                  )}
                </figure>
              </div>
            );
          })}
        </div>
      </div>

      {activeItem && (
        <div
          className="atmosphere-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="atmosphere-lightbox__panel"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="atmosphere-lightbox__close"
              onClick={() => setActiveIndex(null)}
              aria-label="Закрыть"
            >
              ×
            </button>
            <img
              src={activeItem.src}
              alt={activeItem.alt}
              className="atmosphere-lightbox__img"
            />
            <p className="atmosphere-lightbox__caption">
              {activeItem.caption} · {activeItem.tag}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
