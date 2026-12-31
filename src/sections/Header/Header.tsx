import React, { useEffect, useState } from "react";
import { BrandLogo } from "../../components/BrandLogo/BrandLogo";
import { BookingButton } from "../../components/BookingButton/BookingButton";
import "./Header.scss";

type Theme = "dark" | "light";

export const Header: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("obraz-theme");
    return saved === "light" ? "light" : "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("obraz-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <header className="site-header" id="top">
      <div className="site-header__inner">
        <BrandLogo />

        <nav className="site-header__nav" aria-label="Навигация по сайту">
          <a href="#services">Прайс</a>
          <a href="#barbers">Мастера</a>
          <a href="#atmosphere">Атмосфера</a>
          <a href="#location">Локация</a>
        </nav>

        <div className="site-header__actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Включить светлую тему"
                : "Включить тёмную тему"
            }
          >
            {theme === "dark" ? "☀ Светлая" : "☾ Тёмная"}
          </button>
          <BookingButton label="Записаться" variant="primary" />
        </div>
      </div>
    </header>
  );
};
