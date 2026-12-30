import giLogo from "@/assets/icons/gi-short-on-light.svg";
import type { AdminQuizState, SurveyReviewStatus } from "@/types/admin";
import type { AdminQuizVersion } from "@/types/admin-versions";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import type { QuizAuthor, Survey } from "@/types/survey";
import { identityResultQuiz } from "@/utils/result-modules/identityQuizResult.fixtures";
import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";

type ReadyQuiz = Extract<AdminQuizState, { kind: "ready" }>;

interface ReviewedQuiz {
  id: string;
  title: string;
  status: SurveyReviewStatus;
  createdAt: string;
  card?: number; // which prepared quiz lends its pictures and colours
  isPublic?: boolean;
  slugs?: string[];
  tags?: string[];
  ownerAccountId?: string;
  reviewNote?: string;
}

// Fictional quizzes, one in every status, from the shortest title without an
// address to a title of three lines with every tag.
const REVIEWED_QUIZZES: ReviewedQuiz[] = [
  {
    id: "waiting-1",
    title: "Jak oszczędzać wodę w mieście?",
    status: "READY_FOR_REVIEW",
    createdAt: "2026-12-28T09:00:00.000Z",
    card: 3,
    ownerAccountId: "account-1",
  },
  {
    id: "waiting-2",
    title:
      "Transport publiczny w małych miejscowościach - co jest dla Ciebie najważniejsze i kto za to zapłaci?",
    status: "READY_FOR_REVIEW",
    createdAt: "2026-12-27T09:00:00.000Z",
    card: 5,
    slugs: ["transport-publiczny", "transport"],
    tags: ["politics", "elections", "edu-partner"],
    ownerAccountId: "account-3",
  },
  {
    id: "waiting-3",
    title: "Budżet obywatelski mojej gminy",
    status: "READY_FOR_REVIEW",
    createdAt: "2026-12-21T09:00:00.000Z",
    slugs: ["budzet-obywatelski"],
    tags: ["politics"],
    ownerAccountId: "account-2",
  },
  {
    id: "published-1",
    title: "Która epoka do Ciebie pasuje?",
    status: "PUBLISHED",
    createdAt: "2026-12-19T09:00:00.000Z",
    card: 8,
    slugs: ["ktora-epoka"],
    tags: ["history", "entertainment", "world", "featured", "listing"],
    ownerAccountId: "account-2",
  },
  {
    id: "unlisted-1",
    title: "Quiz dla klasy 2b",
    status: "PUBLISHED",
    createdAt: "2026-12-25T09:00:00.000Z",
    isPublic: false,
    slugs: ["klasa-2b"],
    tags: ["history"],
  },
  {
    id: "returned-1",
    title: "Energia i klimat",
    status: "BACK_FOR_FIXES",
    createdAt: "2026-12-26T09:00:00.000Z",
    card: 10,
    slugs: ["energia-i-klimat"],
    tags: ["world"],
    ownerAccountId: "account-1",
    reviewNote:
      "Pytania 3 i 7 pytają o to samo, zostaw jedno.\nW pytaniu 12 podaj źródło danych o cenach energii.",
  },
  {
    id: "rejected-1",
    title: "Kto wygra derby?",
    status: "REJECTED",
    createdAt: "2026-12-24T09:00:00.000Z",
    card: 12,
    tags: ["entertainment"],
    reviewNote: "Quiz nie dotyczy spraw publicznych.",
  },
  {
    id: "removed-1",
    title: "Memy polityczne 2024",
    status: "REMOVED",
    createdAt: "2026-12-23T09:00:00.000Z",
    card: 14,
    slugs: ["memy-2024"],
    tags: ["entertainment", "politics"],
    reviewNote: "Obrazki są użyte bez zgody ich autorek i autorów.",
  },
  {
    id: "replaced-1",
    title: "Kompas wartości",
    status: "NEWER_VERSION_PUBLISHED",
    createdAt: "2026-12-22T09:00:00.000Z",
    card: 16,
    tags: ["world"],
  },
];

// Our own foundation and fictional authors: with a picture and a line, without either, and with a
// name that does not fit one line.
export const REVIEWED_AUTHORS: QuizAuthor[] = [
  {
    id: "author-1",
    name: "Fundacja Generacja Innowacja",
    imageUrl: giLogo,
    description: "Twórcy myPolitics",
  },
  { id: "author-2", name: "Alicja Nowak" },
  {
    id: "author-3",
    name: "Aleksander Brzęczyszczykiewicz",
    description: "Badacz transportu",
  },
  {
    id: "author-4",
    name: "Stowarzyszenie Mieszkanek i Mieszkańców Małych Miejscowości na rzecz Transportu Publicznego",
    description: "Partner merytoryczny",
  },
  { id: "author-5", name: "Zuzanna Lis" },
];

// The orientations of the identity quiz with the pictures of the quiz's card.
const toOrientations = (card: QuizListEntry): Survey["orientations"] => {
  const pictures = [...(card.orientations ?? [])];

  return identityResultQuiz.orientations.map((orientation) => {
    if (orientation.type !== "identity") return orientation;

    const { color, imageUrl, avatar } = pictures.shift() ?? {};

    return {
      ...orientation,
      color,
      imageUrl,
      avatar,
      imageUrlForms: undefined,
    };
  });
};

// A quiz of the panel, read for its review: with the questions and the
// result modules of the identity quiz, and the first of the authors above.
export const toReviewedQuiz = (quizId: string, authorCount = 1): ReadyQuiz => {
  const quiz = REVIEWED_QUIZZES.find(({ id }) => id === quizId);

  if (!quiz) throw new Error(`No such quiz in the fixtures: ${quizId}`);

  const card =
    quiz.card === undefined ? undefined : getPreparedQuizEntries()[quiz.card];

  return {
    kind: "ready",
    status: quiz.status,
    type: "COMMUNITY",
    reviewNote: quiz.reviewNote,
    ownerAccountId: quiz.ownerAccountId,
    tags: quiz.tags ?? [],
    details: {
      isPublic: quiz.isPublic ?? true,
      slugs: quiz.slugs ?? [],
      survey: {
        ...identityResultQuiz,
        id: quiz.id,
        projectId: `project-${quiz.id}`,
        name: quiz.title,
        createdAt: quiz.createdAt,
        logoUrl: card?.logoUrl,
        authors: REVIEWED_AUTHORS.slice(0, authorCount),
        // A quiz without a picture has nothing to draw one from.
        orientations: card ? toOrientations(card) : [],
      },
    },
  };
};

// The versions of one project, newest first: the newest waits for its review,
// the one before it is live and the older ones are replaced.
export const toReviewedVersions = (count: number): AdminQuizVersion[] =>
  Array.from({ length: count }, (_, index) => ({
    id: index === 0 ? "waiting-2" : `version-${count - index}`,
    number: count - index,
    status:
      index === 0
        ? "READY_FOR_REVIEW"
        : index === 1
          ? "PUBLISHED"
          : "NEWER_VERSION_PUBLISHED",
    previousVersionId:
      index === count - 1 ? null : `version-${count - index - 1}`,
    createdAt: `2026-${String(12 - Math.floor(index / 2)).padStart(2, "0")}-${String(27 - index).padStart(2, "0")}T09:00:00.000Z`,
    isLive: index === 1,
  }));
