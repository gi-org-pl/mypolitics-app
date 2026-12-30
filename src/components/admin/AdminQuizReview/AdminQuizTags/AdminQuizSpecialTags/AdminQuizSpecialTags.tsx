import { useId } from "react";

import { AdminQuizSpecialTagRow } from "./AdminQuizSpecialTagRow/AdminQuizSpecialTagRow";
import type { AdminQuizSpecialTagsProps } from "./AdminQuizSpecialTags.types";

// One group of special tags of the quiz in its review - the places of the app
// or the funders - under its heading: each tag in a row of its own, as the
// addresses are, with its picture, its name and a switch that is on while the
// quiz has it. The hero row also names the other published quizzes tagged
// hero, since the home page shows only one.
export const AdminQuizSpecialTags = ({
  heading,
  specialTags,
  heroElsewhere = [],
  onToggle,
}: AdminQuizSpecialTagsProps) => {
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-3">
      <h3 id={headingId} className="text-lg leading-6 font-bold">
        {heading}
      </h3>
      <ul aria-labelledby={headingId} className="grid gap-2 sm:grid-cols-2">
        {specialTags.map((specialTag) => (
          <AdminQuizSpecialTagRow
            key={specialTag.value}
            specialTag={specialTag}
            others={specialTag.value === "hero" ? heroElsewhere : []}
            onToggle={() => onToggle(specialTag.value)}
          />
        ))}
      </ul>
    </section>
  );
};
