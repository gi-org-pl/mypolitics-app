import { MyQuizzes } from "@/components/editor/MyQuizzes/MyQuizzes";
import { useMyQuizzesPage } from "@/utils/my-quizzes/useMyQuizzesPage";

import type { MyQuizzesPageProps } from "./MyQuizzesPage.types";

// The author's list wired to the app: the drafts of the given store, the
// account of the session and the API.
export const MyQuizzesPage = ({ store }: MyQuizzesPageProps) => (
  <MyQuizzes {...useMyQuizzesPage(store)} />
);
