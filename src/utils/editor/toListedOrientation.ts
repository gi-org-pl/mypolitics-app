import type { ListedOrientation } from "@/types/orientation";
import type { OrientationDraft } from "@/types/quiz-draft";
import { toAppOrientation } from "@/utils/quiz-draft/to-app/toAppOrientation";

// An orientation of the draft as the editor's pills and rows show it: its
// name, picture and colour in the language the editor edits.
export const toListedOrientation = (
  orientation: OrientationDraft,
  lang: string,
): ListedOrientation => {
  const { id, name, imageUrl, color } = toAppOrientation(
    orientation,
    lang,
    lang,
  );

  return { id, name, imageUrl, color };
};
