import React, { useState } from "react";
import { SERVICE_CATEGORY_LABELS, SERVICES } from "../../data/obrazData";
import type { ServiceCategory } from "../../types/barbershop";
import { BookingButton } from "../../components/BookingButton/BookingButton";
import "./Services.scss";

type FilterKey = "all" | ServiceCategory;

export const Services: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<FilterKey>("all");

  const categories: Array<{ key: FilterKey; label: string }> = [
    { key: "all", label: "Все услуги" },
    ...(Object.keys(SERVICE_CATEGORY_LABELS) as ServiceCategory[]).map(
      (key) => ({
        key,
        label: SERVICE_CATEGORY_LABELS[key],
      })
    ),
  ];

  const visibleServices =
    activeCategory === "all"
      ? SERVICES
      : SERVICES.filter((item) => item.category === activeCategory);

  return (
    <section className="services" id="services">
      <div className="services__inner">
        <div className="services__top">
          <div>
            <span className="services__eyebrow">Каталог</span>
            <h2 className="services__title">Услуги</h2>
            <p className="services__note">
              Стоимость зависит от мастера и уточняется при записи в Altegio.
            </p>
          </div>

          <div
            className="services__tabs"
            role="group"
            aria-label="Категории услуг"
          >
            {categories.map((cat) => (
              <button
                key={cat.key}
                type="button"
                className={`services__tab ${
                  activeCategory === cat.key ? "services__tab--active" : ""
                }`}
                onClick={() => setActiveCategory(cat.key)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="services__list">
          {visibleServices.map((service) => (
            <div className="services__row" key={service.id}>
              <div className="services__info">
                <h3 className="services__name">{service.title}</h3>
                <span className="services__duration">{service.duration}</span>
              </div>

              <div className="services__right">
                <BookingButton label="Выбрать" variant="compact" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
