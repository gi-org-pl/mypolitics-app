// An address the legacy app made known and the page of this app it now
// leads to. The host is to answer it with a permanent redirect (301) in one
// hop; until it can, the app sends the visitor on itself.
export interface LegacyRedirect {
  from: string;
  to: string;
  keepQuery?: boolean;
}

// A quiz of the legacy app that has a landing page here: its address there
// (the slug, and the database id the questionnaire addresses also carry) and
// its slug in this app.
export interface LegacyQuizRedirect {
  legacySlug?: string;
  legacyId: string;
  slug: string;
}

// A group of legacy addresses by their shape and the one page that replaces
// them all: every address the pattern matches (the path, without the language
// prefix) leads to `to`, in which `$1` stands for the first group of the
// pattern. A group that renamed an address to English keeps the query of the
// visit, with its keys renamed too.
export interface LegacyPathRedirect {
  pattern: RegExp;
  to: string;
  keepQuery?: boolean;
}
