import React from "react";
import { BARBERSHOP_INFO } from "../../data/obrazData";
import "./BookingButton.scss";

interface BookingButtonProps {
  label?: string;
  href?: string;
  variant?: "primary" | "ghost" | "compact";
  className?: string;
}

export const BookingButton: React.FC<BookingButtonProps> = ({
  label = "Записаться",
  href = BARBERSHOP_INFO.bookingUrl,
  variant = "primary",
  className = "",
}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`booking-btn booking-btn--${variant} ${className}`.trim()}
    >
      <span className="booking-btn__label">{label}</span>
      <span className="booking-btn__arrow" aria-hidden="true">
        ↗
      </span>
    </a>
  );
};
