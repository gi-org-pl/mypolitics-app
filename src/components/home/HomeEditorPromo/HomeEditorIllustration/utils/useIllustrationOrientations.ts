import { useLingui } from "@lingui/react";

import {
  FIRST_ORIENTATION,
  SECOND_ORIENTATION,
} from "../HomeEditorIllustration.constants";
import type {
  IllustrationOrientation,
  IllustrationOrientations,
} from "../HomeEditorIllustration.types";

// The two orientations of the pool, in the language of the page.
export const useIllustrationOrientations = (): IllustrationOrientations => {
  const { i18n } = useLingui();
  const translate = ({ id, name, color }: IllustrationOrientation) => ({
    id,
    name: i18n._(name),
    color,
  });

  return {
    first: translate(FIRST_ORIENTATION),
    second: translate(SECOND_ORIENTATION),
  };
};
