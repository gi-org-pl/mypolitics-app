import type { AvatarConfig } from "@/types/avatar";
import type { QuizDraft } from "@/types/quiz-draft";
import { toAvatarConfigPairs } from "@/utils/avatar/config/toAvatarConfigPairs";

import { updateEntityKeys } from "./updateEntityKeys";

const AVATAR_KEY_PREFIX = "avatar.";

// Writes an orientation's avatar as the drawing the form built: its avatar
// keys are replaced as a whole, so an emoji and the parts of the other preset
// go, and the drawing is what the app shows - before an image, too. A symbol
// never chosen (empty) is not written: it stays the best match for the name.
export const setOrientationAvatar = (
  draft: QuizDraft,
  id: string,
  avatar: AvatarConfig,
): QuizDraft =>
  updateEntityKeys(draft, { entity: "orientation", id }, (lists) => ({
    ...lists,
    config: [
      ...lists.config.filter(({ key }) => !key.startsWith(AVATAR_KEY_PREFIX)),
      ...toAvatarConfigPairs(avatar).filter(
        ({ key, value }) => !(key === "avatar.symbol" && value === ""),
      ),
    ],
  }));
