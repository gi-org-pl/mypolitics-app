// A line of a section of `/llms.txt`: a link, and what is behind it.
export interface LlmsLink {
  name: string;
  url: string;
  description?: string;
}

// A section of `/llms.txt`: its heading and its links.
export interface LlmsSection {
  title: string;
  links: readonly LlmsLink[];
}

// The whole file: the name of the site, its summary and its sections.
export interface LlmsTxt {
  title: string;
  summary: string;
  sections: readonly LlmsSection[];
}
