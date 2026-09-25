import React from "react";
import Image from "next/image";

export interface KenzoilLogoProps {
  /** Size in pixels (number) or CSS string (e.g. "100%") */
  size?: number | string;
  /**
   * "emblem": Official circular compass-star mark (1:1 aspect ratio)
   * "full": Full official lockup (Emblem + KENZOIL + Tagline, 502:156 aspect ratio)
   */
  variant?: "emblem" | "full";
  className?: string;
  priority?: boolean;
  /** Backward compatibility placeholder (kept clean without altering official asset) */
  glow?: boolean;
}

/**
 * Official Kenzoil Brand Logo Component
 * Single Source of Truth extracted directly from the official logo_final.pdf vector asset.
 * Preserves authentic geometry, proportions, gradients, and brand colors without distortion.
 */
export default function KenzoilLogo({
  size = 40,
  variant = "emblem",
  className = "",
  priority = false,
}: KenzoilLogoProps) {
  const isEmblem = variant === "emblem";
  const src = isEmblem
    ? "/images/brand/kenzoil-emblem.svg"
    : "/images/brand/kenzoil-logo-full.svg";

  const isNumericSize = typeof size === "number";

  const width = isNumericSize
    ? size
    : undefined;

  const height = isNumericSize
    ? isEmblem
      ? size
      : Math.round(size * (156.02 / 502.03))
    : undefined;

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
      style={
        isNumericSize
          ? { width: `${width}px`, height: `${height}px` }
          : { width: size, height: size }
      }
    >
      <Image
        src={src}
        alt="KenzOil Official Logo"
        width={isEmblem ? 153 : 502}
        height={isEmblem ? 153 : 156}
        priority={priority}
        unoptimized
        className="w-full h-full object-contain pointer-events-none"
      />
    </div>
  );
}
