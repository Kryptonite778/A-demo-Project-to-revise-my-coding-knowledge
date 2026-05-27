declare module "next/image" {
  import * as React from "react";

  export interface ImageProps {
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
    referrerPolicy?: string;
    crossOrigin?: string;
  }

  const Image: React.ComponentType<ImageProps>;
  export default Image;
}
