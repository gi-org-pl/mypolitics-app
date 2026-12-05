import type { Announcements, ScreenReaderInstructions } from "@dnd-kit/core";
import { useLingui } from "@lingui/react/macro";

const labelOf = (entry: { data: { current?: unknown } } | null) =>
  (entry?.data.current as { label?: string } | undefined)?.label ?? "";

// What a screen reader hears during a drag, in the reader's language, with
// the names of what is dragged and where.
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
      onDragOver: ({ active, over }) =>
        over
          ? t`${labelOf(active)} nad: ${labelOf(over)}.`
          : t`${labelOf(active)} poza miejscem upuszczenia.`,
      onDragEnd: ({ active, over }) =>
        over
          ? t`Upuszczono ${labelOf(active)} na: ${labelOf(over)}.`
          : t`Odłożono: ${labelOf(active)}.`,
      onDragCancel: ({ active }) =>
        t`Anulowano przeciąganie: ${labelOf(active)}.`,
    },
  };
};
