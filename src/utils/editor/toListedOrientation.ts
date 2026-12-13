import type { ListedOrientation } from "@/types/orientation";
import type { OrientationDraft } from "@/types/quiz-draft";
import { toAppOrientation } from "@/utils/quiz-draft/to-app/toAppOrientation";

// An orientation of the draft as the editor's pills and rows show it: its
// name, picture and colour in the language the editor edits - drawn as the
// app draws it (`toAppOrientation`): its avatar, else its icon (the one that
// fits its name when it has no look of its own), else its image.
export const toListedOrientation = (
  orientation: OrientationDraft,
  lang: string,
): ListedOrientation => {
  const { id, name, imageUrl, color, avatar } = toAppOrientation(
    orientation,
    lang,
    lang,
  );

  return { id, name, imageUrl, color, avatar };
};
