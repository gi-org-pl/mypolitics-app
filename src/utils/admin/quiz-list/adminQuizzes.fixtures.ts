import type { AdminQuizEntry, AdminQuizProject } from "@/types/admin-quizzes";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";

import { groupAdminQuizzes } from "./quiz-project/groupAdminQuizzes";

const CARDS = getPreparedQuizEntries();

// The card of a prepared quiz as the one of another project, which nobody
// could solve yet.
const toOwnCard = (
  card: QuizListEntry,
  projectId: string,
  takers?: number,
): QuizListEntry => ({ ...card, projectId, takers, logoUrl: undefined });

// The names of the fictional senders by their accounts.
export const ADMIN_QUIZ_SENDERS: ReadonlyMap<string, string> = new Map([
  ["account-1", "Alicja Nowak"],
  ["account-2", "Fundacja Zielone Miasto"],
  ["account-3", "Aleksander Brzęczyszczykiewicz"],
]);

// A quiz of the prepared list as the panel lists it once it is published.
const toPublished = (card: QuizListEntry, index: number): AdminQuizEntry => ({
  id: card.surveyId,
  title: typeof card.name === "string" ? card.name : card.slug,
  status: "PUBLISHED",
  isPublic: true,
  type: index >= 18 ? "COMMUNITY" : "OFFICIAL",
  topics: card.tags,
  specialTags: card.specialTags ?? [],
  slugs: [card.slug],
  ownerAccountId: index >= 18 ? "account-2" : undefined,
  createdAt: new Date(Date.UTC(2026, 10, 28 - index * 9, 10)).toISOString(),
  card,
});

// The fictional quizzes of people, one for each state the list has to show:
// without an address, without a picture, with a long title, with many tags,
// in every status.
const COMMUNITY: AdminQuizEntry[] = [
  {
    id: "waiting-1",
    title: "Jak oszczędzać wodę w mieście?",
    status: "READY_FOR_REVIEW",
    isPublic: true,
    type: "COMMUNITY",
    topics: [],
    specialTags: [],
    slugs: [],
    ownerAccountId: "account-1",
    createdAt: "2026-12-28T10:00:00.000Z",
    card: toOwnCard(CARDS[3], "p-waiting-1"),
  },
  {
    id: "waiting-2",
    title:
      "Transport publiczny w małych miejscowościach - co jest dla Ciebie najważniejsze i kto za to zapłaci?",
    status: "READY_FOR_REVIEW",
    isPublic: true,
    type: "COMMUNITY",
    topics: ["politics", "elections"],
    specialTags: ["edu-partner"],
    slugs: ["transport-publiczny", "transport"],
    ownerAccountId: "account-3",
    createdAt: "2026-12-27T10:00:00.000Z",
    card: toOwnCard(CARDS[5], "p-waiting-2"),
  },
  {
    id: "waiting-3",
    title: "Budżet obywatelski mojej gminy",
    status: "READY_FOR_REVIEW",
    isPublic: true,
    type: "COMMUNITY",
    topics: ["politics"],
    specialTags: [],
    slugs: ["budzet-obywatelski"],
    ownerAccountId: "account-2",
    createdAt: "2026-12-21T10:00:00.000Z",
  },
  {
    id: "waiting-4",
    title: "Która epoka do Ciebie pasuje?",
    status: "READY_FOR_REVIEW",
    isPublic: true,
    type: "COMMUNITY",
    topics: ["history", "entertainment", "world", "politics", "elections"],
    specialTags: ["featured", "listing", "edu-programme", "edu-partner"],
    slugs: ["ktora-epoka"],
    createdAt: "2026-12-19T10:00:00.000Z",
    card: toOwnCard(CARDS[8], "p-waiting-4"),
  },
  {
    id: "draft-1",
    title: "Mój pierwszy quiz",
    status: "DRAFT",
    isPublic: true,
    type: "COMMUNITY",
    topics: [],
    specialTags: [],
    slugs: [],
    ownerAccountId: "account-1",
    createdAt: "2026-12-29T10:00:00.000Z",
  },
  {
    id: "returned-1",
    title: "Energia i klimat",
    status: "BACK_FOR_FIXES",
    isPublic: true,
    type: "COMMUNITY",
    topics: ["world"],
    specialTags: [],
    slugs: ["energia-i-klimat"],
    ownerAccountId: "account-2",
    createdAt: "2026-12-26T10:00:00.000Z",
    card: toOwnCard(CARDS[10], "p-returned-1"),
  },
  {
    id: "unlisted-1",
    title: "Quiz dla klasy 2b",
    status: "PUBLISHED",
    isPublic: false,
    type: "COMMUNITY",
    topics: ["history"],
    specialTags: [],
    slugs: ["klasa-2b"],
    ownerAccountId: "account-1",
    createdAt: "2026-12-25T10:00:00.000Z",
    card: toOwnCard(CARDS[12], "p-unlisted-1", 28),
  },
  {
    id: "rejected-1",
    title: "Kto wygra derby?",
    status: "REJECTED",
    isPublic: true,
    type: "COMMUNITY",
    topics: ["entertainment"],
    specialTags: [],
    slugs: [],
    ownerAccountId: "account-3",
    createdAt: "2026-12-24T10:00:00.000Z",
  },
  {
    id: "removed-1",
    title: "Memy polityczne 2024",
    status: "REMOVED",
    isPublic: true,
    type: "COMMUNITY",
    topics: ["entertainment", "politics"],
    specialTags: [],
    slugs: ["memy-2024"],
    ownerAccountId: "account-3",
    createdAt: "2026-12-23T10:00:00.000Z",
    card: toOwnCard(CARDS[14], "p-removed-1", 1204),
  },
  {
    id: "replaced-1",
    title: "Kompas wartości",
    status: "NEWER_VERSION_PUBLISHED",
    isPublic: true,
    type: "COMMUNITY",
    topics: ["world"],
    specialTags: [],
    slugs: [],
    ownerAccountId: "account-2",
    createdAt: "2026-12-22T10:00:00.000Z",
    card: toOwnCard(CARDS[16], "p-replaced-1", 5310),
  },
];

// Other versions of a published quiz: the ones it replaced, and one that
// waits for a review under a new title.
const toOtherVersions = (card: QuizListEntry): AdminQuizEntry[] => [
  {
    ...toPublished(card, 0),
    id: "project-new",
    title: "Quiz Prezydencki 2025 - druga tura",
    status: "READY_FOR_REVIEW",
    slugs: [],
    previousVersionId: card.surveyId,
    createdAt: "2026-12-29T10:00:00.000Z",
  },
  {
    ...toPublished(card, 0),
    id: "project-old",
    status: "NEWER_VERSION_PUBLISHED",
    slugs: [],
    createdAt: "2026-03-02T10:00:00.000Z",
  },
];

// Every quiz of the panel for a story or a test: the prepared ones as
// published, the first with other versions, and the fictional ones of
// people.
export const ADMIN_QUIZZES: AdminQuizEntry[] = [
  ...COMMUNITY,
  ...toOtherVersions(CARDS[0]),
  ...CARDS.map(toPublished),
];

export const ADMIN_QUIZ_PROJECTS: AdminQuizProject[] =
  groupAdminQuizzes(ADMIN_QUIZZES);

// The same quizzes for someone the API gives no cards.
export const ADMIN_QUIZ_PROJECTS_WITHOUT_CARDS: AdminQuizProject[] =
  groupAdminQuizzes(ADMIN_QUIZZES.map(({ card: _card, ...quiz }) => quiz));
