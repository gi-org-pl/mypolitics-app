import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useSendModeFocus } from "./useSendModeFocus";

const Scene = ({
  isOpen,
  isSending = false,
}: {
  isOpen: boolean;
  isSending?: boolean;
}) => {
  const titleRef = useSendModeFocus(isOpen, isSending);

  return (
    <>
      <h1 key={String(isOpen)} ref={titleRef} tabIndex={-1}>
        {isOpen ? "Choice" : "List"}
      </h1>
      <button type="button">Other</button>
    </>
  );
};

const focusOther = () => screen.getByRole("button").focus();

describe("useSendModeFocus()", () => {
  it("leaves the focus alone when the page opens", () => {
    render(<Scene isOpen={false} />);

    expect(document.body).toHaveFocus();
  });

  it("moves it to the title when the choice opens and when it closes", () => {
    const { rerender } = render(<Scene isOpen={false} />);

    focusOther();
    rerender(<Scene isOpen />);

    expect(screen.getByRole("heading", { name: "Choice" })).toHaveFocus();

    focusOther();
    rerender(<Scene isOpen={false} />);

    expect(screen.getByRole("heading", { name: "List" })).toHaveFocus();
  });

  it("moves it to the title when the batch starts, not when it stops", () => {
    const { rerender } = render(<Scene isOpen />);

    focusOther();
    rerender(<Scene isOpen isSending />);

    expect(screen.getByRole("heading")).toHaveFocus();

    focusOther();
    rerender(<Scene isOpen />);

    expect(screen.getByRole("button")).toHaveFocus();
  });

  it("leaves it alone when one quiz is tried again from the list", () => {
    const { rerender } = render(<Scene isOpen={false} />);

    focusOther();
    rerender(<Scene isOpen={false} isSending />);

    expect(screen.getByRole("button")).toHaveFocus();
  });
});
