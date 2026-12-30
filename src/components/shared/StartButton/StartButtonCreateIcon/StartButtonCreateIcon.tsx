import {
  BAR_PATHS,
  FILL_CLASS_NAMES,
  FILL_COLOR_CLASS_NAMES,
  PLUS_CLASS_NAME,
  PLUS_PATH,
} from "./StartButtonCreateIcon.constants";
import type { StartButtonCreateIconProps } from "./StartButtonCreateIcon.types";

// The mark of a new quiz: the myPolitics sign being put together, with a
// plus as its last block. Pointed at or focused, its bars take their colours
// one after another and the plus turns.
export const StartButtonCreateIcon = ({
  tone,
  isStill,
}: StartButtonCreateIconProps) => (
  <svg
    aria-hidden="true"
    data-start-create=""
    viewBox="0 0 20 16"
    className="h-4 w-5! shrink-0 fill-current"
  >
    {BAR_PATHS.map((path) => (
      <path key={path} d={path} />
    ))}
    {!isStill &&
      BAR_PATHS.map((path, index) => (
        <path
          key={path}
          d={path}
          data-start-fill=""
          className={`${FILL_CLASS_NAMES[index]} ${FILL_COLOR_CLASS_NAMES[tone][index]}`}
        />
      ))}
    <path d={PLUS_PATH} className={isStill ? undefined : PLUS_CLASS_NAME} />
  </svg>
);
