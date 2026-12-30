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
import {
  SEND_IN_USE_MESSAGE,
  SEND_LANGUAGE_MESSAGE,
} from "@/constants/send-for-review";
import type { KeptCopyReason } from "@/types/draft-store";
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

// The title of the author's list and the count under it, also while quizzes
// are chosen for review. The title takes the focus when one takes the place
// of the other, so it is focusable from the code alone.
export const MY_QUIZZES_TITLE_CLASS_NAME =
  "font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[44px] md:leading-13 outline-none";
export const MY_QUIZZES_COUNT_CLASS_NAME =
  "min-h-5.5 text-base leading-5.5 text-gi-dark-gray md:min-h-6 md:text-lg md:leading-6";

// The statuses from which the owner may send a quiz for review.
export const MY_QUIZ_SENDABLE_STATUSES: readonly MyQuizStatus[] = [
  "returned",
  "draft",
];

// Sending several quizzes at once is offered from this many to send.
export const MY_QUIZZES_SEND_MIN_COUNT = 2;

// The checkboxes of that choice, in a darker outline than Athena's: an empty
// one stands on white and has to be seen (3:1, WCAG 1.4.11).
export const MY_QUIZ_CHECKBOX_CLASS_NAME =
  "border-gi-dark-gray enabled:hover:border-gi-primary";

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

// A part of such a row whose tooltip says more than the part shows. A mouse
// reaches it above the link; a finger, which gets no tooltip, still opens
// the row.
export const MY_QUIZ_TOOLTIP_CLASS_NAME =
  "pointer-fine:relative pointer-fine:z-10";

export const MY_QUIZ_ACTION_FOCUS_CLASS_NAME =
  "has-[[data-my-quiz-action]:focus-visible]:outline-2 has-[[data-my-quiz-action]:focus-visible]:outline-offset-2 has-[[data-my-quiz-action]:focus-visible]:outline-solid has-[[data-my-quiz-action]:focus-visible]:outline-gi-primary";

// A quiz with no colours yet (none read, or none chosen) gets the plain
// picture; one array for all of them keeps its background from being drawn
// again on every render.
export const MY_QUIZ_NO_COLORS: readonly string[] = [];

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
    unreachable: msg`Nie usunięto: sprawdź połączenie z internetem i spróbuj ponownie.`,
  },
  send: {
    forbidden: msg`Nie możesz wysłać tego quizu do sprawdzenia.`,
    "not-ready": msg`Nie wysłano: quiz ma braki.`,
    "in-use": SEND_IN_USE_MESSAGE,
    "unsupported-language": SEND_LANGUAGE_MESSAGE,
    "changed-elsewhere": msg`Quiz zmienił się na innym urządzeniu`,
    unreachable: msg`Sprawdź połączenie z internetem i spróbuj ponownie.`,
    "signed-out": SESSION_ENDED_MESSAGE,
  },
  withdraw: {
    forbidden: msg`Nie możesz wycofać tego quizu ze sprawdzania.`,
    "signed-out": SESSION_ENDED_MESSAGE,
  },
};

// What the author is told when a draft is deleted and its copy on the account
// stays, by the reason it stays.
export const MY_QUIZ_KEPT_COPY_MESSAGES: Record<
  KeptCopyReason,
  (title: string) => MessageDescriptor
> = {
  "signed-out": (title) =>
    msg`Szkic „${title}” usunięto, ale quiz na koncie został: zaloguj się, aby go usunąć.`,
  forbidden: (title) =>
    msg`Szkic „${title}” usunięto, ale wysłany quiz został: nie należy do Twojego konta.`,
  "not-draft": (title) =>
    msg`Szkic „${title}” usunięto, ale quiz na koncie został: ma już odpowiedzi albo zmienił status.`,
  refused: (title) =>
    msg`Szkic „${title}” usunięto, ale quiz na koncie został: serwis nie przyjął usunięcia.`,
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
