import { describe, expect, it } from "vitest";

import { AuthDialog } from "../AuthDialog/AuthDialog";
import { loadAuthDialog } from "./loadAuthDialog";

describe("loadAuthDialog()", () => {
  it("loads the auth dialog as the default export React.lazy expects", async () => {
    expect((await loadAuthDialog()).default).toBe(AuthDialog);
  });
});
