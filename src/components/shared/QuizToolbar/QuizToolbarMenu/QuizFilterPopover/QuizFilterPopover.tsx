import type { QuizFilterPopoverProps } from "./QuizFilterPopover.types";
import { usePopoverDismiss } from "./utils/usePopoverDismiss";

// The options of a filter from the tablet up: a white panel under the button
// that opens them, over the list, aligned to the right edge of the button -
// or to its left edge below the xl breakpoint, where the button can stand at
// the left edge of the page. It follows the button in the order of the page,
// so Tab goes on into it; Escape, a press outside and the focus going on
// past it close it.
export const QuizFilterPopover = ({
  id,
  label,
  isStartOnTablet,
  buttonRef,
  onClose,
  children,
}: QuizFilterPopoverProps) => {
  const { panelRef, onKeyDown } = usePopoverDismiss(buttonRef, onClose);

  return (
    <div
      ref={panelRef}
      id={id}
      role="group"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={`absolute top-full right-0 z-20 mt-2 w-85 max-w-[calc(100vw-2rem)] rounded-2xl border border-gi-light-gray-dark bg-white p-4 shadow-[0_12px_32px_-8px_rgb(0_30_36/0.25)] ${isStartOnTablet ? "max-xl:right-auto max-xl:left-0" : ""}`}
    >
      {children}
    </div>
  );
};
