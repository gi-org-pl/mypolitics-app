import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useSceneValue } from "@/utils/module-scene/useSceneValue";

import { renderScene } from "./renderScene";

const Counter = () => {
  const [value, change] = useSceneValue(0);

  return (
    <button type="button" onClick={() => change(value + 1)}>
      {value}
    </button>
  );
};

describe("renderScene", () => {
  describe("given a scene whose value was changed", () => {
    it("keeps the value, and goes back to the untouched one", () => {
      const { goBack } = renderScene(<Counter />);

      fireEvent.click(screen.getByRole("button", { name: "0" }));
      expect(screen.getByRole("button", { name: "1" })).toBeInTheDocument();

      goBack();
      expect(screen.getByRole("button", { name: "0" })).toBeInTheDocument();
    });
  });
});
