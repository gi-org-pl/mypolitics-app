// The account did not answer, so nothing was deleted: the draft and its link
// stay, and deleting can be tried again.
export class AccountUnreachableError extends Error {
  constructor() {
    super("The account's copy could not be reached");
    this.name = "AccountUnreachableError";
  }
}
