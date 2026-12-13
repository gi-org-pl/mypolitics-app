import type { OrientationIconId } from "@/constants/orientation-icon/orientationIcons";
import type { QuizCategory } from "@/types/home";
import type { QuizResultKind, QuizSort } from "@/types/quiz-catalogue";
import type { QuizTag } from "@/types/quiz-tags";

// The picture of an option of the quiz lists, for the places that draw one
// beside its name (the quiz finder): an icon of the orientations' set on a
// disc of a colour, as an orientation's icon is drawn, or a clock face with
// the share of an hour filled that the option stands for. The colour is a
// value, not a token, as the icon's image is drawn with it.
export type QuizOptionIcon =
  | { kind: "set"; id: OrientationIconId; color: string }
  | { kind: "clock"; minutes: number; color: string };

// How long a quiz takes, as the filters group it: up to 10 minutes, 11 to 20,
// and more than 20.
export type QuizLength = "short" | "medium" | "long";

// The category tabs of a quiz list: every quiz, or the quizzes of one
// category.
export type QuizCategoryTab = "all" | QuizCategory;

// What narrows and orders a quiz list: the search, the category tab, the
// result kinds, the tags and the lengths a quiz must have one of (none
// chosen: any), and the order. The home page and /quizzes keep it in the
// address.
export interface QuizFilters {
  query: string;
  category: QuizCategoryTab;
  resultKinds: QuizResultKind[];
  tags: QuizTag[];
  lengths: QuizLength[];
  sort: QuizSort;
}

// How many quizzes each option of the filters would list. Only the tags some
// quiz of the list has are counted: the others are not offered.
export interface QuizFilterCounts {
  resultKinds: Record<QuizResultKind, number>;
  tags: Partial<Record<QuizTag, number>>;
  lengths: Record<QuizLength, number>;
}
