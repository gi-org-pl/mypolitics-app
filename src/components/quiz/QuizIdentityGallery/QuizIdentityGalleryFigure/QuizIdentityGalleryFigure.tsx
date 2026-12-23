import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";

import type { QuizIdentityGalleryFigureProps } from "./QuizIdentityGalleryFigure.types";

// One identity of the gallery: its avatar (96 px) over its name, in a
// 128 px column; the name wraps and is read in full.
export const QuizIdentityGalleryFigure = ({
  orientation,
}: QuizIdentityGalleryFigureProps) => (
  <li className="w-32 shrink-0 snap-start">
    <figure className="flex flex-col items-center gap-3 text-center">
      <OrientationAvatar
        imageUrl={orientation.imageUrl}
        avatar={orientation.avatar}
        color={orientation.color}
        size="portrait"
      />
      <figcaption className="text-base leading-5 font-bold wrap-break-word text-gi-primary">
        {orientation.name}
      </figcaption>
    </figure>
  </li>
);
