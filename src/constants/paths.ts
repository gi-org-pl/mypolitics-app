export const PATHS = {
  generacjaInnowacja: "https://gi.org.pl",
  terms: "/terms",
  privacy: "/privacy",
  // How the data of a person is processed: a page of its own, as in the
  // legacy app.
  gdpr: "/gdpr",
  about: "/about",
  home: "/",
  // The sign-in page; next is the page to go to once signed in.
  signIn: (next?: string) =>
    next ? `/login?next=${encodeURIComponent(next)}` : "/login",
  quizzes: "/quizzes",
  // The landing page of a quiz: what it is and what a taker gets from it.
  quiz: (slug: string) => `/quizzes/${encodeURIComponent(slug)}`,
  // The questionnaire of a quiz, opened from its landing page.
  survey: (slug: string) => `/surveys/${encodeURIComponent(slug)}`,
  // The image of the link preview of a quiz, written when the app is built.
  quizShareImage: (slug: string) =>
    `/quizzes/${encodeURIComponent(slug)}/share.png`,
  result: (resultId: string) => `/results/${encodeURIComponent(resultId)}`,
  // The quiz editor: the author's quizzes, a new one, a draft (with the tab
  // open in it) and "Wypróbuj" of a draft.
  editor: "/editor",
  editorNew: "/editor/new",
  editorDraft: (draftId: string, tab?: string) =>
    `/editor/${encodeURIComponent(draftId)}${tab ? `?tab=${encodeURIComponent(tab)}` : ""}`,
  editorTry: (draftId: string, tab?: string) =>
    `/editor/${encodeURIComponent(draftId)}/try${tab ? `?tab=${encodeURIComponent(tab)}` : ""}`,
  debates: "/debates",
  polls: "https://polls.mypolitics.pl", // external
  whitepaperPDF: "https://mypolitics.pl/static/whitepaper.pdf", // external
} as const;
