import { createdEntitySchema } from "@/services/draft-store/schemas/createdEntity";
import type { PublicationLink } from "@/types/survey-publish";
import { parseItems } from "@/utils/zod/parseItems";

// The link of a new version without the result sections the API does not
// have. A quiz whose sections were never written to the API is read with the
// app's own list of them; taken for the version's, they would be written over
// or removed there, and the API refuses that. `reply` is the API's own list.
export const withStoredSections = (
  link: PublicationLink,
  reply: unknown,
): PublicationLink => {
  const stored = new Set(
    parseItems(reply, createdEntitySchema).map(({ id }) => id),
  );

  return {
    ...link,
    sectionIds: Object.fromEntries(
      Object.entries(link.sectionIds).filter(([, id]) => stored.has(id)),
    ),
  };
};
