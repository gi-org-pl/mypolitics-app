import { getProjectId } from "./getProjectId";

// Whether the app may link to a quiz before reading it: the app knows the
// quiz's project (an API quiz, or a mocked one where the mocks are on). A
// quiz the app does not know is not migrated, and a link to it would end on
// the not-found page.
export const isQuizListed = (slug: string): boolean =>
  getProjectId(slug) !== undefined;
