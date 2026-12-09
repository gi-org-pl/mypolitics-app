import { z } from "zod";

import { storedSessionSchema } from "./storedSessionSchema";

// The record of a quiz as it stands in the storage: the session the store
// writes, with the time of its last change and the fingerprint of the quiz it
// was made for. A record without them - one of the tab's storage from before
// the progress was kept for good - does not pass.
export const storedRecordSchema = storedSessionSchema.extend({
  savedAt: z.number().finite(),
  fingerprint: z.string().min(1),
});

export type StoredRecord = z.infer<typeof storedRecordSchema>;
