import Image from "next/image";
import type { StaticImageData } from "next/image";

interface HeroImageProps {
  src?: string | StaticImageData;
  className?: string;
  alt?: string;
  width?: number;
  height?: number;
}

export default function HeroImage({
  src = "/hero-images/hero-img1.png",
  className = "",
  alt = "Hero Image",
  width = 328,
  height = 312,
}: HeroImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
    />
  );
}
