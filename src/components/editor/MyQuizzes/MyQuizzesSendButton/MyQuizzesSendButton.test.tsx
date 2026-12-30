import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizzesSendButton } from "./MyQuizzesSendButton";

describe("<MyQuizzesSendButton />", () => {
  it("opens the choice", () => {
    const onOpen = vi.fn();
    renderWithI18n(
      <MyQuizzesSendButton
        isLoading={false}
        isDisabled={false}
        onOpen={onOpen}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Wyślij kilka" }));

    expect(onOpen).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["the drafts are checked", { isLoading: true, isDisabled: false }],
    ["a task runs on a quiz", { isLoading: false, isDisabled: true }],
  ])("waits while %s", (_, props) => {
    renderWithI18n(<MyQuizzesSendButton {...props} onOpen={vi.fn()} />);

    expect(screen.getByRole("button", { name: "Wyślij kilka" })).toBeDisabled();
  });
});
