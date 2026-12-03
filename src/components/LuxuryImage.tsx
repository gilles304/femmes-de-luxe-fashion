"use client";

import Image, { ImageProps } from "next/image";
import { useState } from "react";

const FALLBACK_IMAGE =
  "https://images.pexels.com/photos/41345692/pexels-photo-41345692.jpeg?auto=compress&cs=tinysrgb&w=1200";

interface LuxuryImageProps extends Omit<ImageProps, "onError" | "onLoad"> {
  fallbackSrc?: string;
}

export function LuxuryImage({
  src,
  alt,
  className = "",
  fallbackSrc = FALLBACK_IMAGE,
  ...props
}: LuxuryImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [loaded, setLoaded] = useState(false);

  return (
    <Image
      {...props}
      src={imgSrc}
      alt={alt}
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc);
        }
        setLoaded(true);
      }}
      className={`${className} transition-opacity duration-700 ${
        loaded ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
