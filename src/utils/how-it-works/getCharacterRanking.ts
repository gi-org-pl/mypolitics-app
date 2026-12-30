import { HOLIDAY_CHARACTERS } from "@/constants/how-it-works";
import type { HolidayEntry, HolidayResult } from "@/types/how-it-works";

// The characters of the example quiz, the best match first. Those with the
// same percent keep the order of the quiz.
export const getCharacterRanking = (result: HolidayResult): HolidayEntry[] =>
  HOLIDAY_CHARACTERS.map(({ id }) => result[id]).sort(
    (first, second) => second.value - first.value,
  );
