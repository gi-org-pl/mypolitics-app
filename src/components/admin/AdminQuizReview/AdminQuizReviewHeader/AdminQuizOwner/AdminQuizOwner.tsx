import { useLingui } from "@lingui/react/macro";

import type { AdminQuizOwnerProps } from "./AdminQuizOwner.types";
import { AdminQuizOwnerCard } from "./AdminQuizOwnerCard/AdminQuizOwnerCard";
import { AdminQuizOwnerChange } from "./AdminQuizOwnerChange/AdminQuizOwnerChange";

// The account the quiz belongs to, and for an admin the button that gives it
// to another. An account the API did not give is left out, and with nothing
// to show or change the whole block is. Not to be mixed up with the authors,
// whom the page of the quiz names.
export const AdminQuizOwner = ({ owner, onChange }: AdminQuizOwnerProps) => {
  const { t } = useLingui();
  const isShown =
    owner.kind === "account" ||
    (onChange !== undefined && owner.kind !== "unknown");

  if (!isShown && !onChange) return null;

  return (
    <section
      aria-label={t`Konto`}
      className="flex min-w-0 items-center justify-between gap-3 md:justify-start md:gap-4"
    >
      {isShown && (
        <AdminQuizOwnerCard owner={owner} isLinked={onChange !== undefined} />
      )}
      {onChange && (
        <AdminQuizOwnerChange
          hasAccount={owner.kind !== "none"}
          onChange={onChange}
        />
      )}
    </section>
  );
};
