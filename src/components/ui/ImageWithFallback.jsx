"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const DEFAULT_FALLBACK = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'><rect width='100%' height='100%' fill='%2318181b'/><rect x='370' y='230' width='60' height='60' rx='8' fill='none' stroke='%233f3f46' stroke-width='4'/><path d='M390 250h20v20h-20z' fill='%2352525b'/><text x='50%' y='53%' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='18' fill='%23a1a1aa' font-weight='600'>SVG Granite</text><text x='50%' y='60%' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='13' fill='%2352525b'>Image Unavailable</text></svg>";

const ImageWithFallback = ({ src, alt, fallbackSrc = DEFAULT_FALLBACK, ...props }) => {
  const [imgSrc, setImgSrc] = useState(src);

  useEffect(() => {
    setImgSrc(src);
  }, [src]);

  return (
    <Image
      {...props}
      src={imgSrc || fallbackSrc}
      alt={alt}
      onError={() => {
        setImgSrc(fallbackSrc);
      }}
    />
  );
};

export default ImageWithFallback;
