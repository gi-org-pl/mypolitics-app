import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizzesSendStatus } from "./MyQuizzesSendStatus";
import type { MyQuizzesSendStatusProps } from "./MyQuizzesSendStatus.types";

const PROGRESS = { quizKey: "device-d1", position: 2, total: 3 };
const SENT = { count: 2, total: 3 };

describe("<MyQuizzesSendStatus />", () => {
  it.each<[string, Partial<MyQuizzesSendStatusProps>, string]>([
    ["is not open", { isOpen: false }, ""],
    ["is open", {}, "Zaznaczone: 1 z 4"],
    ["has nothing to count", { total: 0 }, ""],
    ["sends a quiz", { progress: PROGRESS }, "Wysyłanie: 2 z 3"],
    [
      "sends again after a batch that stopped",
      { progress: PROGRESS, sent: SENT },
      "Wysyłanie: 2 z 3",
    ],
    ["has sent the batch", { isOpen: false, sent: SENT }, "Wysłano: 2 z 3"],
  ])("given a choice that %s says '%s'", (_, props, text) => {
    renderWithI18n(
      <MyQuizzesSendStatus isOpen chosenCount={1} total={4} {...props} />,
    );

    expect(screen.getByRole("status").textContent).toBe(text);
  });
});
