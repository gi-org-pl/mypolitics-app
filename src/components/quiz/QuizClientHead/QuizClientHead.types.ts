export interface QuizClientHeadProps {
  title: string; // of the page, without the name of the site
  path?: string; // the canonical address inside the site; none: no canonical address
  noIndex?: boolean; // not to be indexed; off by default
}
