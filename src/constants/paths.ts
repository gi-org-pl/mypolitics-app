// The parameters of an address that carry a comparison link: on a result,
// the people compared with it; on the questionnaire of a quiz, the comparison
// to join once it is finished. The first holds their result identifiers, the
// second - given once per person, in the same order - the names the sender
// gave them. The legacy parameter is the first one under its former name,
// still read from links saved before it was renamed. Kept here, with the
// addresses: the configuration of the build reads this file, and it must not
// pull in the macros of the translations.
export const COMPARISON_LINK_PARAM = "compare";
export const COMPARISON_NAME_PARAM = "name";
export const LEGACY_COMPARISON_LINK_PARAM = "porownaj";

// The query of an address: nothing, or `?` with the parameters.
const toQuery = (params?: URLSearchParams) => {
  const query = params?.toString();

  return query ? `?${query}` : "";
};

export const PATHS = {
  generacjaInnowacja: "https://gi.org.pl",
  // The contact section of the foundation's site: its home page has no
  // separate contact page, the navigation's "Kontakt" is this anchor.
  generacjaInnowacjaContact: "https://gi.org.pl/#kontakt",
  // The description of the foundation's publicly funded tasks, which the
  // funding marks link to.
  generacjaInnowacjaGrants: "https://gi.org.pl/dotacje",
  terms: "/terms",
  privacy: "/privacy",
  // How the data of a person is processed: a page of its own, as in the
  // legacy app.
  gdpr: "/gdpr",
  home: "/",
  // The quizzes of the lists as the API had them when the site was built: a
  // file, not a page.
  quizCatalogueSnapshot: "/quiz-catalogue.json",
  // The sign-in page; next is the page to go to once signed in. The API and
  // its e-mails use the same address.
  signIn: (next?: string) =>
    next ? `/sign-in?next=${encodeURIComponent(next)}` : "/sign-in",
  // The registration page, with the same next as the sign-in page.
  signUp: (next?: string) =>
    next ? `/sign-up?next=${encodeURIComponent(next)}` : "/sign-up",
  // The page that sends a link to set a new password, and that sets it when
  // the link of the e-mail opens it (`#token=`). The API's e-mails use it.
  passwordReset: "/password-reset",
  // The account of the signed-in person: how they sign in and their
  // settings.
  account: "/account",
  // Where the link of the confirmation e-mail leads (`#token=`).
  verifyEmail: "/account/verify",
  // The old address of the sign-in page, kept as a redirect to it.
  legacySignIn: "/login",
  quizzes: "/quizzes",
  // The educational section: its landing, the guide for teachers and the
  // page of the survey.
  edu: "/edu",
  eduGuide: "/edu/guide",
  eduSurvey: "/edu/youth-democracy-2027",
  // How a result is calculated, on an example quiz.
  howItWorks: "/how-it-works",
  // The landing pages of the quiz editor: the general one and one for each
  // kind of author.
  editorLanding: "/create",
  editorLandingOrganisations: "/create/organisations",
  editorLandingCreators: "/create/creators",
  editorLandingYouthCouncils: "/create/youth-councils",
  editorLandingTeachers: "/create/teachers",
  // The landing page of a quiz: what it is and what a taker gets from it.
  quiz: (slug: string) => `/quizzes/${encodeURIComponent(slug)}`,
  // The questionnaire of a quiz, opened from its landing page; comparison is
  // the parameters of a comparison link to join once the quiz is finished.
  survey: (slug: string, comparison?: URLSearchParams) =>
    `/surveys/${encodeURIComponent(slug)}${toQuery(comparison)}`,
  // The image of the link preview of a quiz, written when the app is built.
  quizShareImage: (slug: string) =>
    `/quizzes/${encodeURIComponent(slug)}/share.png`,
  // A result; comparison is the parameters of a comparison link of the people
  // compared with it.
  result: (resultId: string, comparison?: URLSearchParams) =>
    `/results/${encodeURIComponent(resultId)}${toQuery(comparison)}`,
  // The quiz editor: the author's quizzes, a new one, a draft (with the tab
  // open in it) and "Wypróbuj" of a draft.
  editor: "/editor",
  editorNew: "/editor/new",
  editorDraft: (draftId: string, tab?: string) =>
    `/editor/${encodeURIComponent(draftId)}${tab ? `?tab=${encodeURIComponent(tab)}` : ""}`,
  editorTry: (draftId: string, tab?: string) =>
    `/editor/${encodeURIComponent(draftId)}/try${tab ? `?tab=${encodeURIComponent(tab)}` : ""}`,
  // The moderation panel of the admins: the quizzes to review and the
  // accounts. A status of the quiz list is kept in the address.
  admin: "/admin",
  adminQuizzes: (status?: string) =>
    status
      ? `/admin/quizzes?status=${encodeURIComponent(status)}`
      : "/admin/quizzes",
  adminQuiz: (surveyId: string) =>
    `/admin/quizzes/${encodeURIComponent(surveyId)}`,
  adminQuizEditor: (surveyId: string) =>
    `/admin/quizzes/${encodeURIComponent(surveyId)}/editor`,
  adminStatistics: "/admin/statistics",
  adminAccounts: "/admin/accounts",
  adminAccount: (accountId: string) =>
    `/admin/accounts/${encodeURIComponent(accountId)}`,
  debates: "/debates",
  polls: "https://polls.mypolitics.pl", // external
  data: "https://data.mypolitics.pl", // external
  whitepaperPDF: "https://mypolitics.pl/static/whitepaper.pdf", // the file is in public/
} as const;
