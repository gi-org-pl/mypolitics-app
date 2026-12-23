import { type RefObject, useLayoutEffect, useRef, useState } from "react";

interface PictureScale {
  boxRef: RefObject<HTMLDivElement | null>; // the box that shows the card
  cardRef: RefObject<HTMLDivElement | null>; // the card at its own size
  scale: number;
  height?: number; // of the box, in px; absent until measured
}

// The scale that fits a card into the width of its box, and the height the
// card has at that scale. Both follow the box and the card: a turned phone,
// a font that arrives late. Without a layout the card keeps its own size.
export const usePictureScale = (): PictureScale => {
  const boxRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ scale: number; height?: number }>({
    scale: 1,
  });

  useLayoutEffect(() => {
    const box = boxRef.current;
    const card = cardRef.current;

    if (!box || !card) return;

    const measure = () => {
      if (!box.clientWidth || !card.offsetWidth) return;

      const scale = box.clientWidth / card.offsetWidth;

      setSize({ scale, height: card.offsetHeight * scale });
    };

    measure();

    if (typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(measure);

    observer.observe(box);
    observer.observe(card);

    return () => observer.disconnect();
  }, []);

  return { boxRef, cardRef, ...size };
};
