import React, { useState, useEffect } from "react";

interface NextImageProps {
  src: string;
  alt: string;
  width?: number | string;
  height?: number | string;
  fill?: boolean;
  className?: string;
  priority?: boolean;
  sizes?: string;
  style?: React.CSSProperties;
  loading?: "lazy" | "eager";
  onLoad?: () => void;
}

export default function NextImage({
  src,
  alt,
  width,
  height,
  fill,
  className = "",
  priority = false,
  sizes,
  style,
  loading,
  onLoad,
  ...rest
}: NextImageProps) {
  const [loaded, setLoaded] = useState(false);

  // Ensure all image URLs are HTTPS, particularly fixing Imgur links
  const secureSrc = src.replace(/^http:\/\//i, "https://");

  const handleImageLoad = () => {
    setLoaded(true);
    if (onLoad) {
      onLoad();
    }
  };

  // Determine native loading strategy
  const nativeLoading = priority ? "eager" : loading || "lazy";

  // For next/image fill layout
  const fillStyles: React.CSSProperties = fill
    ? {
        position: "absolute",
        height: "100%",
        width: "100%",
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        objectFit: "cover",
      }
    : {};

  const sizeProps = !fill
    ? {
        width: width !== undefined ? Number(width) : undefined,
        height: height !== undefined ? Number(height) : undefined,
      }
    : {};

  return (
    <div
      className={`relative overflow-hidden ${fill ? "absolute inset-0 w-full h-full" : "inline-block"}`}
      style={{
        display: fill ? "block" : "inline-block",
        lineHeight: 0,
        ...style,
      }}
    >
      {/* Subtle minimalist watercolor loading shimmer / placeholder */}
      {!loaded && (
        <div
          className="absolute inset-0 bg-[#fdfaf2] animate-pulse flex items-center justify-center rounded-lg"
          style={{ zIndex: 1 }}
        >
          <div className="w-4 h-4 rounded-full border border-stone-300 border-t-stone-500 animate-spin" />
        </div>
      )}

      {/* Optimized iOS image with anti-referrer-blocking policy */}
      <img
        src={secureSrc}
        alt={alt}
        loading={nativeLoading}
        style={{
          ...fillStyles,
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.4s ease-in-out",
        }}
        className={`${className} ${fill ? "w-full h-full object-cover" : ""}`}
        onLoad={handleImageLoad}
        referrerPolicy="no-referrer"
        crossOrigin="anonymous"
        sizes={sizes}
        {...sizeProps}
        {...rest}
      />
    </div>
  );
}
