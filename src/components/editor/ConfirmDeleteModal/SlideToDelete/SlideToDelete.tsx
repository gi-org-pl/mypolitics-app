import { useLingui } from "@lingui/react/macro";

import arrowIcon from "@/assets/icons/arrow-right.svg";
import trashIcon from "@/assets/icons/trash.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { MOVE_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { SLIDE_INSET, SLIDE_KNOB_SIZE } from "./SlideToDelete.constants";
import type { SlideToDeleteProps } from "./SlideToDelete.types";
import { useSlideToDelete } from "./utils/useSlideToDelete";

// The slide-to-delete control of V8: a red track with the trash knob at its
// start and an arrow at its end. The knob follows the pointer and leaves a red
// trail; the label fades as it goes. For a screen reader and the keyboard
// the knob is a slider with the track's label: the arrows move it, Enter
// deletes. It springs back when let go early, at once under reduced motion.
export const SlideToDelete = ({ onDelete }: SlideToDeleteProps) => {
  const { t } = useLingui();
  const slide = useSlideToDelete(onDelete);
  const motion = slide.isDragging ? "" : MOVE_CLASS_NAME;

  return (
    <div
      ref={slide.trackRef}
      className="relative h-12 w-full rounded-3xl border border-gi-red/35 bg-gi-red/8 select-none"
    >
      <div
        aria-hidden
        className={`absolute top-1 bottom-1 left-1 rounded-[20px] bg-gi-red/25 ${motion}`}
        style={{ width: slide.offset + SLIDE_KNOB_SIZE }}
      />
      <span
        aria-hidden
        className="absolute inset-0 flex items-center justify-center px-14 text-center text-base leading-5 font-bold text-gi-red"
        style={{ opacity: Math.max(1 - 1.5 * slide.share, 0) }}
      >
        {t`Przesuń, aby usunąć`}
      </span>
      <span
        aria-hidden
        className={`${ICON_MASK_CLASS_NAME} absolute top-1/2 right-4 size-4 -translate-y-1/2 bg-gi-red mask-contain`}
        style={getIconMaskStyle(arrowIcon)}
      />
      <div
        ref={slide.knobRef}
        role="slider"
        tabIndex={0}
        aria-label={t`Przesuń, aby usunąć`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(slide.share * 100)}
        onPointerDown={slide.onPointerDown}
        onPointerMove={slide.onPointerMove}
        onPointerUp={slide.onPointerUp}
        onPointerCancel={slide.onPointerUp}
        onKeyDown={slide.onKeyDown}
        className={`absolute top-1 flex size-10 cursor-grab touch-none items-center justify-center rounded-full bg-gi-red text-white active:cursor-grabbing ${motion} ${FOCUS_CLASS_NAME}`}
        style={{ left: SLIDE_INSET + slide.offset }}
      >
        <span
          aria-hidden
          className={`${ICON_MASK_CLASS_NAME} size-4.5 bg-white mask-contain forced-colors:bg-[color:ButtonText]`}
          style={getIconMaskStyle(trashIcon)}
        />
      </div>
    </div>
  );
};
