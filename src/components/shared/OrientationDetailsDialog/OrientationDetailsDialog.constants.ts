import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { OrientationType } from "@/types/orientation";

// What kind of orientation the card is about, as a small label over its
// name. An orientation of no known kind has none.
export const ORIENTATION_TYPE_LABELS: Partial<
  Record<OrientationType, MessageDescriptor>
> = {
  ideology: msg`Ideologia`,
  party: msg`Partia`,
  identity: msg`Tożsamość`,
  compass: msg`Kompas`,
  person: msg`Osoba`,
};
