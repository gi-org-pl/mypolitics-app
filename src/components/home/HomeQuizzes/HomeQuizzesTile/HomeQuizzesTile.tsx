import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";

import { PHONE_MEDIA_QUERY } from "@/constants/layout";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";

import { PEEK_LENGTH } from "./HomeQuizzesTile.constants";
import type { HomeQuizzesTileProps } from "./HomeQuizzesTile.types";
import { HomeQuizzesTileCard } from "./HomeQuizzesTileCard/HomeQuizzesTileCard";
import { HomeQuizzesTileRow } from "./HomeQuizzesTileRow/HomeQuizzesTileRow";
import { toTilePictures } from "./utils/toTilePictures";

// "Wszystkie quizy", the last slot of the home page's grid: one link to the
// list of all quizzes that carries the search and the filters, with how
// many quizzes it holds and pictures of the ones the page does not show. A
// tile like the quizzes' tiles from the tablet up, a row like theirs on a
// phone.
export const HomeQuizzesTile = ({
  href,
  count,
  quizzes,
}: HomeQuizzesTileProps) => {
  const { t } = useLingui();
  const isPhone = useMediaQuery(PHONE_MEDIA_QUERY);
  const pictures = toTilePictures(quizzes, PEEK_LENGTH);
  const countLabel = t({
    message: plural(count, {
      one: "# quiz",
      few: "# quizy",
      many: "# quizów",
      other: "# quizu",
    }),
  });

  return isPhone ? (
    <HomeQuizzesTileRow
      href={href}
      countLabel={countLabel}
      pictures={pictures}
    />
  ) : (
    <HomeQuizzesTileCard
      href={href}
      countLabel={countLabel}
      pictures={pictures}
    />
  );
};
