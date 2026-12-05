import type { Announcements, ScreenReaderInstructions } from "@dnd-kit/core";
import { useLingui } from "@lingui/react/macro";

import type { EditorDragData, EditorDropData } from "@/types/editor-dnd";
import { isAlreadyPlaced } from "@/utils/editor-dnd/isAlreadyPlaced";

const dataOf = (entry: { data: { current?: unknown } } | null) =>
  entry?.data.current as EditorDragData | EditorDropData | undefined;

const isAlreadyIn = (
  active: { data: { current?: unknown } },
  over: { data: { current?: unknown } } | null,
) =>
  isAlreadyPlaced(dataOf(active) as EditorDragData | undefined, dataOf(over));

const labelOf = (entry: { data: { current?: unknown } } | null) =>
  (entry?.data.current as { label?: string } | undefined)?.label ?? "";

// What a screen reader hears during a drag, in the reader's language, with
// the names of what is dragged and where. Over a slot that holds the
// orientation already, it hears that nothing will change there.
export const useDragAnnouncements = (): {
  announcements: Announcements;
  screenReaderInstructions: ScreenReaderInstructions;
} => {
  const { t } = useLingui();

  return {
    screenReaderInstructions: {
      draggable: t`Aby podnieść, naciśnij spację albo Enter. Strzałki przesuwają, spacja albo Enter upuszcza, Escape anuluje.`,
    },
    announcements: {
      onDragStart: ({ active }) => t`Podniesiono: ${labelOf(active)}.`,
      onDragOver: ({ active, over }) => {
        if (!over) return t`${labelOf(active)} poza miejscem upuszczenia.`;

        return isAlreadyIn(active, over)
          ? t`${labelOf(active)} nad: ${labelOf(over)}, już tu jest.`
          : t`${labelOf(active)} nad: ${labelOf(over)}.`;
      },
      onDragEnd: ({ active, over }) => {
        if (!over) return t`Odłożono: ${labelOf(active)}.`;

        return isAlreadyIn(active, over)
          ? t`${labelOf(active)} już jest w: ${labelOf(over)}. Nic nie zmieniono.`
          : t`Upuszczono ${labelOf(active)} na: ${labelOf(over)}.`;
      },
      onDragCancel: ({ active }) =>
        t`Anulowano przeciąganie: ${labelOf(active)}.`,
    },
  };
};
