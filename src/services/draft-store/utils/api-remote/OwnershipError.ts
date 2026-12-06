// A survey the editor just made is not the signed-in person's draft: the API
// made it without an owner or in another status. Nothing more is written to
// it (see `assertOwnedDraft`).
export class OwnershipError extends Error {
  constructor(surveyId: string) {
    super(`The survey ${surveyId} is not an owned draft`);
    this.name = "OwnershipError";
  }
}
