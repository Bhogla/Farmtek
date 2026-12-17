import type { ImageAsset } from "../../data/images";

interface Props extends ImageAsset {
  sizes?: string;
  className?: string;
  priority?: boolean;
  style?: React.CSSProperties;
}

export function ResponsiveImage({
  lg,
  sm,
  lgW,
  smW,
  width,
  height,
  alt,
  sizes = "100vw",
  className,
  priority = false,
  style,
}: Props) {
  return (
    <img
      src={lg}
      srcSet={`${sm} ${smW}w, ${lg} ${lgW}w`}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding={priority ? "sync" : "async"}
      className={className}
      style={style}
    />
  );
}
