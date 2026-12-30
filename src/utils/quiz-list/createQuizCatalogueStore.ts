import { QUIZ_LIST_MAX_AGE_MS } from "@/constants/quiz-list";
import type { QuizListEntry } from "@/types/quiz-catalogue";

interface QuizCatalogueSources {
  // Reads the list from the API; `loadKnown` gives the quizzes known so far.
  load: (
    language: string,
    loadKnown: () => Promise<QuizListEntry[] | undefined>,
  ) => Promise<QuizListEntry[]>;
  // Reads the list as the build of the site had it.
  loadSnapshot: () => Promise<QuizListEntry[] | undefined>;
}

// The quizzes of the lists, kept between the pages of one visit, by
// language. `peek` gives what is known at once. `restore` gives it too, or
// the list the build had, asked for once. `keep` takes the list a page came
// with, when none is known yet. `read` gives a list no older than
// `QUIZ_LIST_MAX_AGE_MS`, asking the API when there is none; readers that
// come while it is asked share its reply, and it rejects when it fails.
// Only the API can say that there is no quiz: an empty list of the build, or
// of the page, counts as not known.
export const createQuizCatalogueStore = ({
  load,
  loadSnapshot,
}: QuizCatalogueSources) => {
  const lists = new Map<string, { quizzes: QuizListEntry[]; readAt: number }>();
  const requests = new Map<string, Promise<QuizListEntry[]>>();
  let snapshot: Promise<QuizListEntry[] | undefined> | undefined;

  const peek = (language: string): QuizListEntry[] | undefined =>
    lists.get(language)?.quizzes;

  const restore = async (
    language: string,
  ): Promise<QuizListEntry[] | undefined> => {
    const known = peek(language);

    if (known) return known;

    snapshot ??= loadSnapshot();

    const built = await snapshot;

    return peek(language) ?? (built?.length ? built : undefined);
  };

  const keep = (language: string, quizzes: QuizListEntry[]) => {
    if (quizzes.length === 0 || lists.has(language)) return;

    lists.set(language, { quizzes, readAt: 0 });
  };

  const request = async (language: string) => {
    try {
      const quizzes = await load(language, () => restore(language));

      lists.set(language, { quizzes, readAt: Date.now() });

      return quizzes;
    } finally {
      requests.delete(language);
    }
  };

  const read = (language: string): Promise<QuizListEntry[]> => {
    const list = lists.get(language);

    if (list && Date.now() - list.readAt < QUIZ_LIST_MAX_AGE_MS) {
      return Promise.resolve(list.quizzes);
    }

    const pending = requests.get(language) ?? request(language);

    requests.set(language, pending);

    return pending;
  };

  return { peek, restore, keep, read };
};

export type QuizCatalogueStore = ReturnType<typeof createQuizCatalogueStore>;
