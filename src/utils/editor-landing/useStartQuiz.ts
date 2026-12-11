import type { MouseEvent } from "react";
import { useNavigate } from "react-router";

import { PATHS } from "@/constants/paths";
import { useRequireAuth } from "@/utils/auth/useRequireAuth";
import { isEditorEnabled } from "@/utils/editor/isEditorEnabled";

// The start of a new quiz from a landing page of the editor: a link to the
// editor's new quiz whose press asks for an account first, as creating a
// quiz keeps it there, and then opens the new quiz. A press with a modifier
// key or another button opens the link the browser's way (a new tab, a new
// window). A build without the editor has nothing at that address, so there
// the account is all it asks for.
export const useStartQuiz = (): ((
  event: MouseEvent<HTMLAnchorElement>,
) => void) => {
  const requireAuth = useRequireAuth();
  const navigate = useNavigate();

  return (event) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    requireAuth("create-quiz", () => {
      if (isEditorEnabled()) navigate(PATHS.editorNew);
    });
  };
};
