import chevronIcon from "@/assets/icons/chevron-down.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { useFiltersDisclosure } from "@/utils/dom/useFiltersDisclosure";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { QuizFilterPopover } from "./QuizFilterPopover/QuizFilterPopover";
import {
  CHOSEN_MENU_BUTTON_CLASS_NAME,
  IDLE_MENU_BUTTON_CLASS_NAME,
  MENU_BUTTON_CLASS_NAME,
} from "./QuizToolbarMenu.constants";
import type { QuizToolbarMenuProps } from "./QuizToolbarMenu.types";
import { QuizToolbarMenuOption } from "./QuizToolbarMenuOption/QuizToolbarMenuOption";

// One filter of the toolbar from the tablet up: a pill with the name of the
// filter that opens its options. With options chosen it shows the first of
// them and how many more there are; the name of the filter stays for
// assistive technology. The options stay open as they are pressed, as
// several can be chosen.
export const QuizToolbarMenu = <Value extends string>({
  label,
  options,
  isAtStart = false,
  onToggle,
}: QuizToolbarMenuProps<Value>) => {
  const { id, isOpen, buttonRef, toggle, close } = useFiltersDisclosure();
  const [first, ...others] = options.filter(({ isChosen }) => isChosen);

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={isOpen ? id : undefined}
        onClick={toggle}
        className={`${MENU_BUTTON_CLASS_NAME} ${first ? CHOSEN_MENU_BUTTON_CLASS_NAME : IDLE_MENU_BUTTON_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      >
        <span>
          <span className={first && "sr-only"}>{label}</span>
          {first && ` ${first.label}`}
          {others.length > 0 && ` +${others.length}`}
        </span>
        <span
          aria-hidden="true"
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3 mask-contain`}
          style={getIconMaskStyle(chevronIcon)}
        />
      </button>
      {isOpen && (
        <QuizFilterPopover
          id={id}
          label={label}
          align={isAtStart ? "start" : "start-on-tablet"}
          buttonRef={buttonRef}
          onClose={close}
        >
          <div className="-m-2 flex flex-col gap-1">
            {options.map(({ value, ...option }) => (
              <QuizToolbarMenuOption
                key={value}
                {...option}
                onClick={() => onToggle(value)}
              />
            ))}
          </div>
        </QuizFilterPopover>
      )}
    </div>
  );
};
