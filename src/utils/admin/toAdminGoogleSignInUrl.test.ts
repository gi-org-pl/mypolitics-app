import { describe, expect, it } from "vitest";

import { toAdminGoogleSignInUrl } from "./toAdminGoogleSignInUrl";

const API = "https://api.mypolitics.test/api";

describe("toAdminGoogleSignInUrl()", () => {
  it("starts a Google sign-in at the API, in the language of the page", () => {
    expect(toAdminGoogleSignInUrl("en", API)).toBe(
      `${API}/v1/session/google?language=en`,
    );
  });

  it("asks for Polish for any other language", () => {
    expect(toAdminGoogleSignInUrl("uk", API)).toBe(
      `${API}/v1/session/google?language=pl`,
    );
  });
});
