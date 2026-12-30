import { Switch } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";
import { Fragment, useId } from "react";
import { Link } from "react-router";

import { QuizOptionPicture } from "@/components/shared/QuizOptionPicture/QuizOptionPicture";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { PATHS } from "@/constants/paths";

import type { AdminQuizSpecialTagRowProps } from "./AdminQuizSpecialTagRow.types";

// One special tag in the row of an address: its picture, its name and the
// switch, which is faded and does not react while the tag cannot be set. The
// picture and the name turn the switch too, and shade the row under the
// pointer.
// The hero row is given the other quizzes tagged hero, which the home page
// shows only one of: a line under it links to them - as the hero of now
// while this quiz is not, or as a clash once this one is too.
export const AdminQuizSpecialTagRow = ({
  specialTag,
  others,
  onToggle,
}: AdminQuizSpecialTagRowProps) => {
  const { i18n } = useLingui();
  const switchId = useId();
  const noteId = useId();
  const hasNote = others.length > 0;
  const links = others.map((quiz, index) => (
    <Fragment key={quiz.id}>
      {index > 0 && ", "}
      <Link
        to={PATHS.adminQuiz(quiz.id)}
        className={`font-bold underline underline-offset-2 ${FOCUS_CLASS_NAME}`}
      >
        {quiz.title}
      </Link>
    </Fragment>
  ));

  return (
    <li
      className={`flex flex-col gap-1.5 rounded-2xl border border-gi-light-gray-dark py-2 ps-2 pe-3 ${specialTag.isDisabled ? "" : "has-[label:hover]:bg-gi-ash"} ${TINT_CLASS_NAME}`}
    >
      <div className="flex min-h-8 items-center gap-3">
        <label
          htmlFor={switchId}
          className={`flex min-w-0 flex-1 items-center gap-3 text-base leading-5 font-bold text-gi-primary ${specialTag.isDisabled ? "" : "cursor-pointer"}`}
        >
          <span className="flex size-8 shrink-0">
            <QuizOptionPicture icon={specialTag.icon} />
          </span>
          {i18n._(specialTag.label)}
        </label>
        <Switch
          id={switchId}
          checked={specialTag.isOn}
          disabled={specialTag.isDisabled}
          aria-describedby={hasNote ? noteId : undefined}
          onCheckedChange={onToggle}
          className={specialTag.isDisabled ? "opacity-40" : undefined}
        />
      </div>
      {hasNote && (
        <p
          id={noteId}
          className={`ps-11 text-sm leading-5 ${specialTag.isOn ? "text-gi-red" : "text-gi-primary/70"}`}
        >
          {specialTag.isOn ? (
            <Trans>
              Głównym quizem jest też {links}. Strona główna pokaże tylko jeden.
            </Trans>
          ) : (
            <Trans>Głównym quizem jest teraz {links}.</Trans>
          )}
        </p>
      )}
    </li>
  );
};
