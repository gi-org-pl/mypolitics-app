import { z } from "zod";

import { OWN_RESULTS_STORAGE_KEY } from "@/constants/storage";
import type { OwnResult } from "@/types/comparison";
import type { JsonStorage } from "@/types/storage";

const ownResultSchema = z.object({
  surveyId: z.string().min(1),
  resultId: z.uuidv4(),
});

// The results handed in from this browser, the newest first. None when
// nothing was handed in, or what is kept is not a list; an item of the list
// that is not a result this app wrote is left out.
export const readOwnResults = (storage: JsonStorage<unknown>): OwnResult[] => {
  const value = storage.getItem(OWN_RESULTS_STORAGE_KEY);

  return Array.isArray(value)
    ? value.flatMap((item) => {
        const read = ownResultSchema.safeParse(item);

        return read.success ? [read.data] : [];
      })
    : [];
};
