import { fireEvent, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { CheckpointsOption } from "./CheckpointsOption";

// A page behind the option that takes the focus when the setting changes, as
// the questionnaire does when a card leaves it.
const Page = () => {
  const [isOn, setOn] = useState(true);

  return (
    <>
      <button type="button">behind</button>
      <CheckpointsOption
        isOn={isOn}
        onChange={(next) => {
          screen.getByRole("button", { name: "behind" }).focus();
          setOn(next);
        }}
      />
    </>
  );
};

describe("<CheckpointsOption />", () => {
  it.each([true, false])(
    "given checkpoints on: %s shows it and hands on the other",
    (isOn) => {
      const onChange = vi.fn();
      renderWithI18n(<CheckpointsOption isOn={isOn} onChange={onChange} />);

      const option = screen.getByRole("switch", {
        name: "Checkpointy między pytaniami",
      });
      expect(option).toHaveAttribute("aria-checked", String(isOn));

      fireEvent.click(option);
      expect(onChange).toHaveBeenCalledWith(!isOn);
    },
  );

  it("shows a card that nothing can reach", () => {
    renderWithI18n(<CheckpointsOption isOn onChange={vi.fn()} />);

    const example = screen.getByTestId("checkpoint-example");
    expect(example).toHaveAttribute("inert");
    expect(example).toHaveAttribute("aria-hidden", "true");
    expect(example).toHaveTextContent("50%");
    expect(screen.queryAllByRole("button")).toHaveLength(0);
  });

  it("keeps the focus on the switch when the page behind takes it", () => {
    renderWithI18n(<Page />);
    const option = screen.getByRole("switch");

    option.focus();
    fireEvent.click(option);

    expect(option).toHaveFocus();
    expect(option).not.toBeChecked();
  });
});
