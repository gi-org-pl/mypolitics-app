import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { toOrientationIconUrl } from "@/utils/orientation-icon/toOrientationIconUrl";

import { QuizOptionClock } from "./QuizOptionClock/QuizOptionClock";
import type { QuizOptionPictureProps } from "./QuizOptionPicture.types";

// The picture of an option of the quiz lists, as large as its parent: an
// icon of the orientations' set drawn as an orientation's icon is - the same
// disc of its colour with the glyph on it - or a clock face. It is
// decoration: the name of the option beside it says what it is.
export const QuizOptionPicture = ({ icon }: QuizOptionPictureProps) => (
  <span aria-hidden="true" className="flex size-full shrink-0">
    {icon.kind === "clock" ? (
      <QuizOptionClock minutes={icon.minutes} color={icon.color} />
    ) : (
      <OrientationAvatar
        imageUrl={toOrientationIconUrl(icon.id, icon.color)}
        color={icon.color}
        size="fill"
      />
    )}
  </span>
);
