/*
 * Author: Audrey Anulegeh
 * lastly modified: November 28 2026
 *
 * Description:
 * This is a reusable image component that displays an image with a fallback option. If the image fails to load or if no source is provided, it shows a placeholder with a gradient background and a message indicating that the image is unavailable. The component also supports lazy loading for better performance.
 */

import { useState } from "react";

export default function ImageWithFallback({ src, alt, className = "" }) {
  const [imageError, setImageError] = useState(false);

  // Show a placeholder if there is no image or the image fails to load
  if (!src || imageError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br from-[#f7f4f0] via-[#ead8d4] to-[#b68f86] ${className}`}
      >
        <div className="flex h-full items-center justify-center text-sm font-medium text-[#77716b]">
          Image unavailable
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setImageError(true)}
      className={`object-cover ${className}`}
    />
  );
}
