import type { MyQuiz, MyQuizGroup } from "@/types/my-quizzes";
import { getProjectKeys } from "@/utils/quiz-versions/getProjectKeys";

import { getMyQuizKey } from "./getMyQuizKey";

// When a version was made. A draft's date is from the clock of this browser,
// which can be behind the API's: a version is never older than the one it was
// made from.
const toCreation = ({ version }: MyQuiz, versions: readonly MyQuiz[]) => {
  const previous = versions.find(
    (other) =>
      other.version !== undefined &&
      other.version.id === version?.previousVersionId,
  )?.version;

  return Math.max(
    Date.parse(version?.createdAt ?? ""),
    previous ? Date.parse(previous.createdAt) + 1 : Number.NEGATIVE_INFINITY,
  );
};

const isLive = ({ status }: MyQuiz) =>
  status === "published" || status === "unlisted";

// The author's quizzes, each once with its versions, in the order the first
// of them came in. The newest version is the one made last, not the one
// edited last. A quiz without a version stays alone, by the key of its entry:
// a copy of an account's quiz in this browser has that quiz's id.
export const groupMyQuizzes = (quizzes: readonly MyQuiz[]): MyQuizGroup[] => {
  const projects = getProjectKeys(
    quizzes.flatMap(({ version }) => version ?? []),
  );
  const groups = new Map<string, MyQuiz[]>();

  for (const quiz of quizzes) {
    const project = quiz.version && projects.get(quiz.version.id);
    const key = project ? `project-${project}` : getMyQuizKey(quiz);

    groups.set(key, [...(groups.get(key) ?? []), quiz]);
  }

  return [...groups.values()].map((group) => {
    const versions = [...group].sort(
      (first, second) => toCreation(second, group) - toCreation(first, group),
    );
    const [front, ...earlier] = versions;

    return { front, earlier, live: versions.find(isLive) };
  });
};
