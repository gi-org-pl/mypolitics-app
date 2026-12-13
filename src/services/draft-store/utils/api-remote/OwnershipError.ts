// A survey the editor just made is not a draft its sender can keep writing:
// the API made it for someone else or in another status. Nothing more is
// written to it (see `assertSenderDraft`).
export class OwnershipError extends Error {
  constructor(surveyId: string) {
    super(`The survey ${surveyId} is not the sender's draft`);
    this.name = "OwnershipError";
  }
}
