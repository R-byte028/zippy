import Image from "next/image";

type ImagePlaceholderProps = {
  /** Path relative to /public, e.g. "/images/hero-zippy.png" */
  src?: string;
  alt: string;
  /** Human label shown inside the placeholder box, e.g. "HERO MASCOT" */
  label: string;
  /** Recommended dimensions, e.g. "800x800px, transparent PNG" */
  spec: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
};

/**
 * Renders the real image once `src` is provided and the file exists in /public.
 * Until then, renders a dashed placeholder box documenting exactly what
 * asset is expected here (name, dimensions, format) so drop-in is trivial.
 */
export default function ImagePlaceholder({
  src,
  alt,
  label,
  spec,
  width,
  height,
  className = "",
  priority = false,
}: ImagePlaceholderProps) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className={className}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`Placeholder for ${label}`}
      className={`flex flex-col items-center justify-center gap-2 border-2 border-dashed border-shock/50 bg-surface/60 text-center p-4 ${className}`}
      style={{ width: "100%", aspectRatio: `${width} / ${height}`, maxWidth: width }}
    >
      <span className="font-mono text-xs uppercase tracking-widest text-shock">
        {label}
      </span>
      <span className="font-mono text-[11px] text-muted">{spec}</span>
      <span className="font-mono text-[11px] text-muted">
        {width}×{height}
      </span>
    </div>
  );
}
