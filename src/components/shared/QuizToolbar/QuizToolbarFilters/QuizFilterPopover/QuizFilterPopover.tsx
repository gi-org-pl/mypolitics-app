import type { QuizFilterPopoverProps } from "./QuizFilterPopover.types";
import { usePopoverDismiss } from "./utils/usePopoverDismiss";

// The filters from the tablet up: a white panel under "Filtry", aligned to
// its right edge, over the list. It follows the button in the order of the
// page, so Tab goes on into it; Escape and a press outside close it.
export const QuizFilterPopover = ({
  id,
  label,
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
      className="absolute top-full right-0 z-20 mt-2 w-85 max-w-[calc(100vw-2rem)] rounded-2xl border border-gi-light-gray-dark bg-white p-4 shadow-[0_12px_32px_-8px_rgb(0_30_36/0.25)]"
    >
      {children}
    </div>
  );
};
