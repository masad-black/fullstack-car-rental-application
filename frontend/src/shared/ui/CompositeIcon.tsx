import Image, { type StaticImageData } from "next/image";

/**
 * One vector layer of a multi-part Figma icon.
 * `inset` places the layer's box inside the icon (CSS inset shorthand),
 * `bleed` grows the image past that box so strokes are not clipped,
 * and `isFlipped` mirrors the layer vertically, as it is in the design file.
 */
export type IconPiece = {
  src: StaticImageData;
  inset: string;
  bleed: string;
  isFlipped?: boolean;
};

type CompositeIconProps = {
  pieces: readonly IconPiece[];
  /** Width in px; also the height unless `height` is given. */
  size: number;
  height?: number;
  className?: string;
};

export function CompositeIcon({ pieces, size, height = size, className = "" }: CompositeIconProps) {
  return (
    <span
      aria-hidden="true"
      className={`relative block shrink-0 overflow-hidden ${className}`}
      style={{ width: size, height }}
    >
      {pieces.map((piece, index) => (
        <span key={index} className="absolute" style={{ inset: piece.inset }}>
          <span className={`absolute inset-0 ${piece.isFlipped ? "-scale-y-100" : ""}`}>
            <span className="absolute" style={{ inset: piece.bleed }}>
              <Image src={piece.src} alt="" fill className="max-w-none" />
            </span>
          </span>
        </span>
      ))}
    </span>
  );
}
