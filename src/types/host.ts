// What the host of the built site needs to answer a request, given by where
// it runs, so that the rules can be tested without the host.
export interface HostServices {
  // A file of the build by its address, or nothing when the build has none.
  // The headers are those of the visit that may shorten the answer (an entity
  // tag, a range).
  readFile: (path: string, headers?: Headers) => Promise<Response | undefined>;
  // Whether the API has a quiz with this slug or identifier; nothing when the
  // API could not be asked.
  hasQuiz: (address: string) => Promise<boolean | undefined>;
}

// A redirect of the host: where it leads and with which status.
export interface HostRedirectAnswer {
  target: string;
  status: number;
}
