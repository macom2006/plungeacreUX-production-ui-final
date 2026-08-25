import "./ImageSlot.css";

export interface ImageSlotProps {
  /** Aspect ratio as width/height, e.g. "4 / 5". */
  ratio?: string;
  shape?: "rounded" | "rect" | "circle";
  /** Names the photograph that belongs here — photography is unchosen. */
  subject: string;
}

/**
 * Fixed-ratio placeholder for unchosen photography, per the design handoff:
 * every drawn photo ships as an empty slot naming its subject. Swap for real
 * imagery by replacing this element with an <img> of the same ratio.
 */
export function ImageSlot({ ratio = "4 / 3", shape = "rounded", subject }: ImageSlotProps) {
  return (
    <div
      aria-hidden="true"
      className={`image-slot image-slot--${shape}`}
      style={{ aspectRatio: ratio }}
    >
      <span>{subject}</span>
    </div>
  );
}
