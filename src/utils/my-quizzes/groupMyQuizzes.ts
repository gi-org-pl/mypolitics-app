import type { MyQuiz, MyQuizGroup } from "@/types/my-quizzes";
import { getProjectKeys } from "@/utils/quiz-versions/getProjectKeys";

import { getMyQuizKey } from "./getMyQuizKey";

const toCreation = ({ version }: MyQuiz) => version?.createdAt ?? "";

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
    const versions = [...group].sort((first, second) =>
      toCreation(second).localeCompare(toCreation(first)),
    );
    const [front, ...earlier] = versions;

    return { front, earlier, live: versions.find(isLive) };
  });
};
