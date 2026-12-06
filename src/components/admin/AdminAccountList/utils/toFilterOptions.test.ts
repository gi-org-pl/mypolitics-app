import type { MessageDescriptor } from "@lingui/core";
import { describe, expect, it } from "vitest";

import { ACCOUNT_STATUS_LABELS } from "@/constants/admin";

import { toFilterOptions } from "./toFilterOptions";

const translate = (label: MessageDescriptor) => label.message ?? label.id;

describe("toFilterOptions()", () => {
  it("offers every account first, then each value", () => {
    expect(
      toFilterOptions(ACCOUNT_STATUS_LABELS, "Każdy status", translate),
    ).toEqual([
      { label: "Każdy status" },
      { value: "ACTIVE", label: "Aktywne" },
      { value: "SUSPENDED", label: "Zawieszone" },
    ]);
  });
});
