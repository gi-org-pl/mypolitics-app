import { AdminQuizAuthors } from "../AdminQuizAuthors/AdminQuizAuthors";
import { AdminQuizSlugs } from "../AdminQuizSlugs/AdminQuizSlugs";
import { AdminQuizTags } from "../AdminQuizTags/AdminQuizTags";
import { AdminQuizType } from "../AdminQuizType/AdminQuizType";
import type { AdminQuizSettingsProps } from "./AdminQuizSettings.types";

// What a moderator sets on a quiz, in two columns on a wide screen: where it
// is found and whose it is on the left, its tags on the right.
export const AdminQuizSettings = ({
  slugs,
  addressesRef,
  type,
  authors,
  tags,
}: AdminQuizSettingsProps) => (
  <div className="grid gap-x-12 gap-y-8 lg:grid-cols-2">
    <div className="flex min-w-0 flex-col gap-8">
      <div ref={addressesRef}>
        <AdminQuizSlugs {...slugs} />
      </div>
      {type && <AdminQuizType {...type} />}
      <AdminQuizAuthors authors={authors} />
    </div>
    <div className="min-w-0">
      <AdminQuizTags {...tags} />
    </div>
  </div>
);
