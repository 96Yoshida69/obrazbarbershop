import { useState } from "react";
import { BARBERSHOP_INFO } from "../../data/obrazData";
import "./BrandLogo.scss";

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = "" }: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <a
      href="#top"
      className={`brand-logo ${className}`.trim()}
      aria-label={`${BARBERSHOP_INFO.brandName} — на главную`}
    >
      {BARBERSHOP_INFO.logoUrl && !imgFailed ? (
        <img
          src={BARBERSHOP_INFO.logoUrl}
          alt={BARBERSHOP_INFO.brandName}
          className="brand-logo__img"
          width={36}
          height={36}
          decoding="async"
          onError={() => setImgFailed(true)}
        />
      ) : null}
      <span className="brand-logo__text">{BARBERSHOP_INFO.brandName}</span>
    </a>
  );
}
