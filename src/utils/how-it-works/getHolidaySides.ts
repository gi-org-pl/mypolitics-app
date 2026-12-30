import { HOLIDAY_SIDES } from "@/constants/how-it-works";
import type { HolidayEntry, HolidayResult } from "@/types/how-it-works";

// The results of the sides of the axes, in the order of the example quiz.
export const getHolidaySides = (result: HolidayResult): HolidayEntry[] =>
  HOLIDAY_SIDES.map(({ id }) => result[id]);
