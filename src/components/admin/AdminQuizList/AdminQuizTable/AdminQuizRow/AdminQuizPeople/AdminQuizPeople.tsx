import { useLingui } from "@lingui/react/macro";

import { AccountAvatar } from "@/components/account/AccountAvatar/AccountAvatar";
import { MY_QUIZ_TOOLTIP_CLASS_NAME } from "@/constants/my-quizzes";

import { MAX_FACE_COUNT } from "./AdminQuizPeople.constants";
import type { AdminQuizPeopleProps } from "./AdminQuizPeople.types";

// Whose the quiz is: the first name, and how many more there are, with the
// faces of all of them on a wide screen. The account that sent the quiz is
// named as the sender, not as the author.
export const AdminQuizPeople = ({ names, isSender }: AdminQuizPeopleProps) => {
  const { t } = useLingui();
  const [first, ...others] = names;
  const role = isSender ? `${t`Wysłane przez`}: ` : "";

  return (
    <span
      title={`${role}${names.join(", ")}`}
      className={`flex min-w-0 items-center gap-1.5 xl:col-start-[sender] xl:row-start-1 ${MY_QUIZ_TOOLTIP_CLASS_NAME}`}
    >
      {others.length > 0 && (
        <span aria-hidden="true" className="hidden shrink-0 -space-x-1 xl:flex">
          {names.slice(0, MAX_FACE_COUNT).map((name) => (
            <AccountAvatar
              key={name}
              displayName={name}
              size="small"
              className="size-6! overflow-hidden! rounded-full! bg-white! p-0! text-[10px]! ring-1 ring-gi-primary/25"
            />
          ))}
        </span>
      )}
      {role && <span className="sr-only">{role}</span>}
      <span className="truncate">{first}</span>
      {others.length > 0 && (
        <>
          <span aria-hidden="true" className="shrink-0">
            +{others.length}
          </span>
          <span className="sr-only">{others.join(", ")}</span>
        </>
      )}
    </span>
  );
};
