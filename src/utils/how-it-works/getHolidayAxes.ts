import { HOLIDAY_AXES } from "@/constants/how-it-works";
import type { HolidayAxisResult, HolidayResult } from "@/types/how-it-works";

// The axes of the example quiz with the results of their sides.
export const getHolidayAxes = (result: HolidayResult): HolidayAxisResult[] =>
  HOLIDAY_AXES.map(({ id, start, end }) => ({
    id,
    start: result[start],
    end: result[end],
  }));
