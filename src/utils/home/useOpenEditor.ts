import { useNavigate } from "react-router";

import { PATHS } from "@/constants/paths";
import { useRequireAuth } from "@/utils/auth/useRequireAuth";
import { isEditorEnabled } from "@/utils/editor/isEditorEnabled";

// The way from the home page to the editor: an account first, as creating a
// quiz keeps it there, then the author's quizzes at /editor. A build without
// the editor has nothing at that address, so there the account is all it
// asks for.
export const useOpenEditor = (): (() => void) => {
  const requireAuth = useRequireAuth();
  const navigate = useNavigate();

  return () =>
    requireAuth("create-quiz", () => {
      if (isEditorEnabled()) navigate(PATHS.editor);
    });
};
