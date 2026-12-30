// From the tablet up a 40 px pill; on a phone a column of the picture and
// the name, 68 px high.
export const TOPIC_CLASS_NAME =
  "flex cursor-pointer items-center max-md:min-w-0 max-md:grow max-md:flex-col max-md:gap-1 max-md:rounded-xl max-md:text-xs max-md:leading-4 max-md:text-gi-primary md:min-h-10 md:gap-2 md:rounded-full md:border md:text-sm md:leading-5 md:font-bold md:transition-colors md:duration-200";

// Forced colours drop the fill, so the chosen topic is underlined there.
export const CHOSEN_TOPIC_CLASS_NAME =
  "max-md:font-bold md:border-gi-primary md:bg-gi-primary md:text-white forced-colors:underline";

export const IDLE_TOPIC_CLASS_NAME =
  "md:border-gi-primary/20 md:bg-white md:text-gi-primary md:hover:bg-gi-ash";

// The disc of the picture. On a phone a ring stands around the chosen one,
// and its room is kept around the others.
export const TOPIC_PICTURE_CLASS_NAME =
  "flex shrink-0 rounded-full max-md:size-12 max-md:border-2 max-md:p-0.5 md:size-7";
