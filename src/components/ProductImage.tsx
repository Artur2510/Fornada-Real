import { useState } from "react";

interface ProductImageProps {
  src?: string;
  alt: string;
  className?: string;
}

/**
 * Exibe a foto do produto quando `src` existe e carrega com sucesso.
 * Caso contrário (campo vazio ou arquivo ainda não adicionado em /public),
 * cai automaticamente no placeholder "foto em breve".
 */
export function ProductImage({ src, alt, className = "" }: ProductImageProps) {
  const [failed, setFailed] = useState(false);
  const showPlaceholder = !src || failed;

  if (showPlaceholder) {
    return (
      <div
        role="img"
        aria-label={`${alt} — foto em breve`}
        className={`flex flex-col items-center justify-center gap-1 bg-brand-cream text-brand-brown ${className}`}
      >
        <span aria-hidden="true" className="text-3xl">
          🍪
        </span>
        <span className="text-xs font-medium tracking-wide">Foto em breve</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`bg-brand-cream object-contain ${className}`}
    />
  );
}
