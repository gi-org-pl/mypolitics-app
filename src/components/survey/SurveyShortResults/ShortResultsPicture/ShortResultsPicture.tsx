import type { ReactNode } from "react";

import { usePictureScale } from "./utils/usePictureScale";

interface ShortResultsPictureProps {
  children: ReactNode; // a card of a fixed width
}

// Shows a card of a fixed width in the width there is, as an image is shown:
// drawn smaller as a whole, never laid out again. The box takes the height the
// drawn card has.
export const ShortResultsPicture = ({ children }: ShortResultsPictureProps) => {
  const { boxRef, cardRef, scale, height } = usePictureScale();

  return (
    <div
      ref={boxRef}
      data-testid="short-results-picture"
      className="w-full overflow-hidden rounded-2xl"
      style={{ height }}
    >
      <div
        ref={cardRef}
        className="w-max origin-top-left"
        style={{ transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
};
