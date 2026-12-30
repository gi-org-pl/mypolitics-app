import type { Ref } from "react";

import type { AdminQuizAuthorsProps } from "../AdminQuizAuthors/AdminQuizAuthors.types";
import type { AdminQuizSlugsProps } from "../AdminQuizSlugs/AdminQuizSlugs.types";
import type { AdminQuizTagsProps } from "../AdminQuizTags/AdminQuizTags.types";
import type { AdminQuizTypeProps } from "../AdminQuizType/AdminQuizType.types";

export interface AdminQuizSettingsProps {
  slugs: AdminQuizSlugsProps;
  addressesRef: Ref<HTMLDivElement>;
  type?: AdminQuizTypeProps; // for an admin only
  authors: AdminQuizAuthorsProps["authors"];
  tags: AdminQuizTagsProps;
}
