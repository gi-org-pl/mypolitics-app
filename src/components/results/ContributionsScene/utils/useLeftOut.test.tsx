import { fireEvent, render, screen } from "@testing-library/react";
import { type ReactNode, useState } from "react";
import { describe, expect, it } from "vitest";

import { SceneContext } from "@/utils/module-scene/sceneContext";

import { useLeftOut } from "./useLeftOut";

const Dialog = ({ children }: { children: ReactNode }) => {
  const [value, change] = useState<unknown>();

  return <SceneContext value={{ value, change }}>{children}</SceneContext>;
};

const Way = () => {
  const { leftOutIds, isMoved, toggle } = useLeftOut();

  return (
    <>
      <output>{`${isMoved}: ${leftOutIds.join(", ")}`}</output>
      <button type="button" onClick={() => toggle("a")}>
        a
      </button>
      <button type="button" onClick={() => toggle("b")}>
        b
      </button>
    </>
  );
};

const press = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

describe("useLeftOut", () => {
  it("takes categories out and puts them back", () => {
    render(
      <Dialog>
        <Way />
      </Dialog>,
    );

    const state = screen.getByRole("status");

    expect(state).toHaveTextContent("false:");

    press("a");
    press("b");
    expect(state).toHaveTextContent("true: a, b");

    press("a");
    expect(state).toHaveTextContent("true: b");

    press("b");
    expect(state).toHaveTextContent("false:");
  });
});
