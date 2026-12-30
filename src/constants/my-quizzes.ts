import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import checkIcon from "@/assets/icons/check.svg";
import clockIcon from "@/assets/icons/clock.svg";
import closeIcon from "@/assets/icons/close.svg";
import eyeOffIcon from "@/assets/icons/eye-off.svg";
import linkIcon from "@/assets/icons/link.svg";
import pencilIcon from "@/assets/icons/pencil.svg";
import resetIcon from "@/assets/icons/reset.svg";
import warningIcon from "@/assets/icons/warning.svg";
import type {
  MyQuizFailureReason,
  MyQuizStatus,
  MyQuizTaskKind,
  MyQuizzesFilter,
  MyQuizzesImportProblem,
  MyQuizzesSort,
} from "@/types/my-quizzes";

// The endpoints of the quizzes a signed-in person owns. The list and the
// status change go with the session cookie; the result count is public.
export const OWNER_QUIZ_ENDPOINTS = {
  owned: "/v1/account/me/surveys",
  survey: (surveyId: string) => `/v1/survey/${encodeURIComponent(surveyId)}`,
  status: (surveyId: string) =>
    `/v1/survey/${encodeURIComponent(surveyId)}/status`,
  stats: (surveyId: string) =>
    `/v1/survey/${encodeURIComponent(surveyId)}/stats`,
  newVersion: (surveyId: string) =>
    `/v1/survey/${encodeURIComponent(surveyId)}/edit`,
} as const;

// The author's quiz list puts first what needs them: a returned quiz, then the
// drafts, then what waits for a reviewer, then what is out, then what the
// review closed for good, and last the versions a newer one replaced.
export const MY_QUIZ_STATUS_ORDER: readonly MyQuizStatus[] = [
  "returned",
  "draft",
  "in-review",
  "published",
  "unlisted",
  "rejected",
  "removed",
  "replaced",
];

// The list keeps a published quiz its newer version replaced, greyed out:
// this is what dims its card or row.
export const MY_QUIZ_FADED_CLASS_NAME = "opacity-60 grayscale";

// The statuses whose card carries the reviewer's words under it.
export const MY_QUIZ_NOTE_STATUSES: readonly MyQuizStatus[] = [
  "returned",
  "rejected",
  "removed",
];

// The status filters and the sort menu appear from this many quizzes: with
// fewer, every quiz is in view anyway.
export const MY_QUIZZES_FILTER_MIN_COUNT = 4;

// The filter group of each status: published quizzes are one group, listed
// or not.
export const MY_QUIZ_STATUS_FILTERS: Record<
  MyQuizStatus,
  Exclude<MyQuizzesFilter, "all">
> = {
  returned: "returned",
  draft: "draft",
  "in-review": "in-review",
  published: "published",
  unlisted: "published",
  rejected: "rejected",
  removed: "removed",
  replaced: "replaced",
};

// The filters in the order of the list: everything, then the status groups.
export const MY_QUIZZES_FILTERS: readonly MyQuizzesFilter[] = [
  "all",
  "returned",
  "draft",
  "in-review",
  "published",
  "rejected",
  "removed",
  "replaced",
];

export const MY_QUIZZES_SORTS: readonly MyQuizzesSort[] = [
  "status",
  "changed",
  "title",
];

// How the author's list shows a status: its icon in its own colour and its
// name - the words the editor's review banner and moderation use.
export const MY_QUIZ_STATUS_LOOK: Record<
  MyQuizStatus,
  { icon: string; colorClassName: string; label: MessageDescriptor }
> = {
  returned: {
    icon: warningIcon,
    colorClassName: "text-mp-orange",
    label: msg`Do poprawy`,
  },
  draft: {
    icon: pencilIcon,
    colorClassName: "text-gi-primary",
    label: msg`Szkic`,
  },
  "in-review": {
    icon: clockIcon,
    colorClassName: "text-mp-blue",
    label: msg`Czeka na sprawdzenie`,
  },
  published: {
    icon: checkIcon,
    colorClassName: "text-mp-green",
    label: msg`Opublikowany`,
  },
  unlisted: {
    icon: linkIcon,
    colorClassName: "text-mp-grey-blue",
    label: msg`Tylko z linkiem`,
  },
  rejected: {
    icon: closeIcon,
    colorClassName: "text-gi-red",
    label: msg`Odrzucony`,
  },
  removed: {
    icon: eyeOffIcon,
    colorClassName: "text-gi-dark-gray",
    label: msg`Usunięty`,
  },
  replaced: {
    icon: resetIcon,
    colorClassName: "text-gi-dark-gray",
    label: msg`Starsza wersja`,
  },
};

// The name of each filter: a group of quizzes, so in the plural.
export const MY_QUIZZES_FILTER_LABELS: Record<
  MyQuizzesFilter,
  MessageDescriptor
> = {
  all: msg`Wszystkie`,
  returned: msg`Do poprawy`,
  draft: msg`Szkice`,
  "in-review": msg`Czekają`,
  published: msg`Opublikowane`,
  rejected: msg`Odrzucone`,
  removed: msg`Usunięte`,
  replaced: msg`Starsze wersje`,
};

// The name of each order of the sort menu.
export const MY_QUIZZES_SORT_LABELS: Record<MyQuizzesSort, MessageDescriptor> =
  {
    status: msg`Według statusu`,
    changed: msg`Ostatnio zmienione`,
    title: msg`Nazwa`,
  };

// The main action of a quiz of the list is its title, stretched over the
// whole card or row, so the card is one link with the title as its name and
// the "more" button stays a button of its own. The card or row is `relative`
// and draws the focus of the action as its own outline.
export const MY_QUIZ_ACTION_CLASS_NAME =
  "text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none";

export const MY_QUIZ_ACTION_FOCUS_CLASS_NAME =
  "has-[[data-my-quiz-action]:focus-visible]:outline-2 has-[[data-my-quiz-action]:focus-visible]:outline-offset-2 has-[[data-my-quiz-action]:focus-visible]:outline-solid has-[[data-my-quiz-action]:focus-visible]:outline-gi-primary";

// A quiz with no colours yet (none read, or none chosen) gets the plain
// picture; one array for all of them keeps its background from being drawn
// again on every render.
export const MY_QUIZ_NO_COLORS: readonly string[] = [];

// One item of the list's menus (a quiz's "more" menu, the sort): a 44 px
// line. The item with the focus is shaded, as under the pointer - the menu
// focuses its first item when it opens, so an outline would mark it at
// every opening; forced colours, which drop the shade, get the outline. The
// colour of its words is the caller's (see below).
export const MY_QUIZ_MENU_ITEM_CLASS_NAME =
  "flex h-11 w-full cursor-pointer items-center gap-3 rounded-[10px] px-3 text-left text-[15px] leading-5 font-medium outline-none hover:bg-gi-ash focus-visible:bg-gi-ash forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-solid transition-[color,background-color] duration-300 ease-in-out motion-reduce:transition-none";

// The words of a menu item: the page's colour, red for one that deletes.
export const MY_QUIZ_MENU_ITEM_TEXT_CLASS_NAMES = {
  default: "text-gi-primary",
  danger: "text-gi-red",
} as const;

// What the author is told when a task on a quiz did not work.
export const MY_QUIZ_FAILURE_MESSAGES: Record<
  MyQuizTaskKind,
  MessageDescriptor
> = {
  copy: msg`Nie udało się skopiować quizu na to urządzenie.`,
  "new-version": msg`Nie udało się zacząć nowej wersji quizu.`,
  duplicate: msg`Nie udało się zduplikować quizu.`,
  export: msg`Nie udało się zapisać quizu do pliku.`,
  delete: msg`Nie udało się usunąć quizu.`,
  send: msg`Nie udało się wysłać quizu do sprawdzenia.`,
  withdraw: msg`Nie udało się wycofać quizu ze sprawdzania.`,
};

const SESSION_ENDED_MESSAGE = msg`Sesja wygasła. Zaloguj się ponownie.`;

// What the author is told when a deletion or a status change was refused for
// a reason they can understand.
export const MY_QUIZ_FAILURE_REASON_MESSAGES: Partial<
  Record<
    MyQuizTaskKind,
    Partial<Record<MyQuizFailureReason, MessageDescriptor>>
  >
> = {
  delete: {
    conflict: msg`Tego quizu nie da się już usunąć - ma odpowiedzi albo zmienił się w międzyczasie.`,
    forbidden: msg`Nie możesz usunąć tego quizu.`,
  },
  send: {
    forbidden: msg`Nie możesz wysłać tego quizu do sprawdzenia.`,
    "not-ready": msg`Nie wysłano: quiz ma braki.`,
    "signed-out": SESSION_ENDED_MESSAGE,
  },
  withdraw: {
    forbidden: msg`Nie możesz wycofać tego quizu ze sprawdzania.`,
    "signed-out": SESSION_ENDED_MESSAGE,
  },
};

// What the author is told when the one quiz file they picked did not become
// a draft.
export const MY_QUIZZES_IMPORT_MESSAGES: Record<
  MyQuizzesImportProblem,
  MessageDescriptor
> = {
  "not-a-quiz": msg`Ten plik nie jest quizem z edytora.`,
  "newer-version": msg`Ten plik zapisała nowsza wersja edytora. Odśwież stronę i spróbuj jeszcze raz.`,
  storage: msg`Przeglądarka nie zapisała quizu. Zwolnij trochę miejsca i spróbuj jeszcze raz.`,
};

// The same after picking several files, in front of the names of those that
// failed.
export const MY_QUIZZES_FILES_IMPORT_MESSAGES: Record<
  MyQuizzesImportProblem,
  (names: string) => MessageDescriptor
> = {
  "not-a-quiz": (names) => msg`To nie są quizy z edytora: ${names}`,
  "newer-version": (names) =>
    msg`Odśwież stronę i spróbuj jeszcze raz. Te pliki zapisała nowsza wersja edytora: ${names}`,
  storage: (names) =>
    msg`Zwolnij trochę miejsca i spróbuj jeszcze raz. Przeglądarka nie zapisała: ${names}`,
};
