import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { HATCH_LIGHT_CLASS_NAME } from "@/constants/hatch";
import { FADE_IN_CLASS_NAME } from "@/constants/motion";
import type { Orientation } from "@/types/orientation";
import { OrientationComparisonContext } from "@/utils/comparison/useOrientationComparison";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { Traits } from "./Traits";

const proChoice: Orientation = {
  id: "pro-choice",
  type: "ideology",
  name: "Pro-choice",
  imageUrl: "https://example.com/pro-choice.svg",
  color: "#851c22",
};
const proEuro: Orientation = {
  id: "pro-euro",
  type: "ideology",
  name: "Pro-Euro",
  imageUrl: "https://example.com/pro-euro.svg",
  color: "#b69d59",
};
const anarchism: Orientation = {
  id: "anarchism",
  type: "ideology",
  name: "Anarchizm",
  imageUrl: "https://example.com/anarchism.svg",
  color: "#192430",
};
const monarchism: Orientation = {
  id: "monarchism",
  type: "ideology",
  name: "Monarchizm",
  imageUrl: "https://example.com/monarchism.svg",
  color: "#9b51e0",
};

const traits = [proChoice, proEuro, anarchism, monarchism];

const friend: Orientation = {
  id: "friend",
  type: "person",
  name: "Ania",
  imageUrl: "https://example.com/ania.png",
};

const EMPTY_LINE = "Brak zdobytych cech";
const UNKNOWN_LINE =
  "Nie wiadomo, jakie cechy ma ten wynik. Brakuje w nim zapisanych odpowiedzi.";

const getPill = (name: string) => {
  const pill = screen
    .getAllByTestId("trait-pill")
    .find((item) => within(item).queryByText(name));

  if (!pill) throw new Error(`No pill named ${name}`);

  return pill;
};

const getBody = (name: string) =>
  within(getPill(name)).getByTestId("trait-pill-body");

const queryAvatar = (name: string) =>
  within(getPill(name)).queryByTestId("trait-pill-avatar");

describe("<Traits />", () => {
  describe("given traits", () => {
    it("renders one pill per trait, with its icon and name", () => {
      renderWithI18n(
        <Traits
          title="Cechy"
          traits={traits}
          earnedIds={["monarchism", "anarchism", "pro-choice"]}
        />,
      );

      const pills = screen.getAllByTestId("trait-pill");

      expect(pills.map((pill) => pill.textContent)).toEqual([
        "Pro-choice",
        "Anarchizm",
        "Monarchizm",
      ]);
      expect(
        within(getPill("Anarchizm")).getByTestId("trait-pill-image"),
      ).toHaveAttribute("src", anarchism.imageUrl);
      expect(getBody("Anarchizm").style.getPropertyValue("--trait-color")).toBe(
        "#192430",
      );
      expect(screen.getByRole("heading", { name: "Cechy" })).toBeVisible();
    });

    it("renders the pills as a list, each item named by its trait", () => {
      renderWithI18n(
        <Traits traits={traits} earnedIds={["anarchism", "monarchism"]} />,
      );

      const list = screen.getByRole("list");
      const items = within(list).getAllByRole("listitem");

      expect(items.map((item) => item.textContent)).toEqual([
        "Anarchizm",
        "Monarchizm",
      ]);
      expect(list).toHaveClass("flex", "flex-wrap");
      // The item is the module's own element: one pill in each, and it lets
      // a long name shrink to the width of the list.
      for (const item of items) {
        expect(item.parentElement).toBe(list);
        expect(within(item).getAllByTestId("trait-pill")).toHaveLength(1);
        expect(item).toHaveClass("max-w-full", "min-w-0");
      }
    });

    it("passes the trait and its holder to each pill", () => {
      renderWithI18n(
        <Traits
          traits={traits}
          earnedIds={["pro-choice", "anarchism"]}
          comparison={{
            orientation: friend,
            earnedIds: ["pro-choice", "pro-euro"],
          }}
        />,
      );

      expect(
        screen
          .getAllByTestId("trait-pill")
          .map((pill) => [
            within(pill).getByTestId("trait-pill-image").getAttribute("src"),
            within(pill)
              .getByTestId("trait-pill-body")
              .style.getPropertyValue("--trait-color"),
            pill.getAttribute("data-holder"),
          ]),
      ).toEqual([
        [proChoice.imageUrl, proChoice.color, "both"],
        [proEuro.imageUrl, proEuro.color, "other"],
        [anarchism.imageUrl, anarchism.color, "taker"],
      ]);
    });

    it("passes the other side to each pill only in a comparison", () => {
      const { unmount } = renderWithI18n(
        <Traits traits={traits} earnedIds={["pro-choice", "pro-euro"]} />,
      );

      expect(screen.queryByTestId("trait-pill-avatar")).not.toBeInTheDocument();

      unmount();
      renderWithI18n(
        <Traits
          traits={traits}
          earnedIds={["pro-choice", "pro-euro"]}
          comparison={{
            orientation: friend,
            earnedIds: ["pro-choice", "pro-euro"],
          }}
        />,
      );

      const avatars = screen.getAllByTestId("trait-pill-avatar");

      expect(avatars).toHaveLength(2);
      for (const avatar of avatars) {
        expect(avatar.querySelector("img")).toHaveAttribute(
          "src",
          friend.imageUrl,
        );
      }
    });

    it("renders a pill without an icon with the name alone", () => {
      renderWithI18n(
        <Traits
          traits={[{ ...anarchism, imageUrl: undefined }]}
          earnedIds={["anarchism"]}
        />,
      );

      expect(screen.getByText("Anarchizm")).toBeInTheDocument();
      expect(screen.queryByTestId("trait-pill-image")).not.toBeInTheDocument();
    });

    it("does not make pills of traits without a description interactive", () => {
      renderWithI18n(<Traits traits={traits} earnedIds={["anarchism"]} />);

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
      expect(getPill("Anarchizm")).not.toHaveAttribute("tabindex");
    });

    it("draws a trait listed twice once and skips one without a name", () => {
      renderWithI18n(
        <Traits
          traits={[anarchism, anarchism, { ...proEuro, name: " " }]}
          earnedIds={["anarchism", "pro-euro", "unknown"]}
        />,
      );

      expect(screen.getAllByTestId("trait-pill")).toHaveLength(1);
    });
  });

  describe("given an orientation without a name", () => {
    it("does not draw the trait", () => {
      renderWithI18n(
        <Traits
          traits={[{ ...proEuro, name: undefined }, anarchism]}
          earnedIds={["pro-euro", "anarchism"]}
        />,
      );

      expect(screen.getAllByTestId("trait-pill")).toHaveLength(1);
      expect(getPill("Anarchizm")).toBeInTheDocument();
    });
  });

  describe("given a comparison", () => {
    const renderComparison = (otherOrientation: Orientation = friend) =>
      renderWithI18n(
        <Traits
          traits={traits}
          earnedIds={["pro-choice", "anarchism"]}
          comparison={{
            orientation: otherOrientation,
            earnedIds: ["pro-choice", "pro-euro"],
          }}
        />,
      );

    it("renders a shared trait solid, with the other side avatar", () => {
      renderComparison();

      expect(getBody("Pro-choice")).not.toHaveClass(HATCH_LIGHT_CLASS_NAME);
      expect(queryAvatar("Pro-choice")?.querySelector("img")).toHaveAttribute(
        "src",
        friend.imageUrl,
      );
    });

    it("renders a trait only the other side earned hatched, with their avatar", () => {
      renderComparison();

      expect(getBody("Pro-Euro")).toHaveClass(HATCH_LIGHT_CLASS_NAME);
      expect(queryAvatar("Pro-Euro")).toBeInTheDocument();
    });

    it("renders a trait only the taker earned solid, with no avatar", () => {
      renderComparison();

      expect(getBody("Anarchizm")).not.toHaveClass(HATCH_LIGHT_CLASS_NAME);
      expect(queryAvatar("Anarchizm")).not.toBeInTheDocument();
    });

    it("says in words whose each trait is", () => {
      renderComparison();

      expect(
        screen.getByText("Pro-choice - wspólna z: Ania"),
      ).toBeInTheDocument();
      expect(screen.getByText("Pro-Euro - tylko Ania")).toBeInTheDocument();
      expect(getPill("Anarchizm")).toHaveTextContent(/^Anarchizm$/);
    });

    it("renders a placeholder when the other side has no avatar", () => {
      renderComparison({ ...friend, imageUrl: undefined });

      const avatar = queryAvatar("Pro-choice");

      expect(avatar).toBeInTheDocument();
      expect(avatar?.querySelector("img")).toBeNull();
    });

    it("keeps the order of the definitions and drops what neither earned", () => {
      renderComparison();

      expect(
        screen
          .getAllByTestId("trait-pill")
          .map((pill) => pill.getAttribute("data-holder")),
      ).toEqual(["both", "other", "taker"]);
      expect(screen.queryByText("Monarchizm")).not.toBeInTheDocument();
    });

    it("renders the taker pills without an avatar when the other side earned nothing", () => {
      renderWithI18n(
        <Traits
          traits={traits}
          earnedIds={["anarchism"]}
          comparison={{ orientation: friend, earnedIds: [] }}
        />,
      );

      expect(screen.getAllByTestId("trait-pill")).toHaveLength(1);
      expect(screen.queryByTestId("trait-pill-avatar")).not.toBeInTheDocument();
    });
  });

  describe("given no traits", () => {
    it("renders the empty line", () => {
      renderWithI18n(<Traits title="Cechy" traits={traits} earnedIds={[]} />);

      expect(screen.getByText(EMPTY_LINE)).toBeVisible();
      expect(screen.queryByRole("list")).not.toBeInTheDocument();
    });

    it("renders the empty line when neither side earned any", () => {
      renderWithI18n(
        <Traits
          traits={traits}
          earnedIds={[]}
          comparison={{ orientation: friend, earnedIds: [] }}
        />,
      );

      expect(screen.getByText(EMPTY_LINE)).toBeVisible();
    });

    it("renders the empty line when the quiz defines no traits", () => {
      renderWithI18n(<Traits traits={[]} earnedIds={["anarchism"]} />);

      expect(screen.getByText(EMPTY_LINE)).toBeVisible();
    });

    it("renders the other side pills hatched when only they earned traits", () => {
      renderWithI18n(
        <Traits
          traits={traits}
          earnedIds={[]}
          comparison={{
            orientation: friend,
            earnedIds: ["pro-euro", "monarchism"],
          }}
        />,
      );

      expect(screen.queryByText(EMPTY_LINE)).not.toBeInTheDocument();
      expect(screen.getAllByTestId("trait-pill")).toHaveLength(2);
      for (const body of screen.getAllByTestId("trait-pill-body")) {
        expect(body).toHaveClass(HATCH_LIGHT_CLASS_NAME);
      }
      expect(screen.getAllByTestId("trait-pill-avatar")).toHaveLength(2);
    });
  });

  describe("given a result whose traits are not known", () => {
    it("says so, and not that there are none", () => {
      renderWithI18n(<Traits title="Cechy" traits={traits} />);

      expect(screen.getByText(UNKNOWN_LINE)).toBeVisible();
      expect(screen.queryByText(EMPTY_LINE)).not.toBeInTheDocument();
    });

    it("draws no trait of the other side as theirs alone", () => {
      renderWithI18n(
        <Traits
          traits={traits}
          comparison={{ orientation: friend, earnedIds: ["pro-euro"] }}
        />,
      );

      expect(screen.getByText(UNKNOWN_LINE)).toBeVisible();
      expect(screen.queryByTestId("trait-pill")).not.toBeInTheDocument();
    });
  });

  describe("given a trait without a colour", () => {
    it("uses the neutral colour", () => {
      renderWithI18n(
        <Traits
          traits={[{ ...anarchism, color: undefined }]}
          earnedIds={["anarchism"]}
        />,
      );

      expect(getBody("Anarchizm")).toHaveClass("bg-gi-dark-gray");
      expect(getBody("Anarchizm").style.getPropertyValue("--trait-color")).toBe(
        "",
      );
    });
  });

  describe("given a trait with a light colour", () => {
    it("renders the label in a dark tone", () => {
      renderWithI18n(
        <Traits
          traits={[{ ...anarchism, color: "#ffe066" }]}
          earnedIds={["anarchism"]}
        />,
      );

      expect(getBody("Anarchizm")).toHaveClass("text-gi-primary");
    });
  });

  describe("given handlers", () => {
    it("passes onStatsClick and onInfoClick to the wrapper", () => {
      const onStatsClick = vi.fn();
      const onInfoClick = vi.fn();

      renderWithI18n(
        <Traits
          title="Cechy"
          traits={traits}
          earnedIds={["anarchism"]}
          onStatsClick={onStatsClick}
          onInfoClick={onInfoClick}
        />,
      );

      fireEvent.click(
        screen.getByRole("button", { name: "Statystyki: Cechy" }),
      );
      fireEvent.click(
        screen.getByRole("button", { name: "Informacje: Cechy" }),
      );

      expect(onStatsClick).toHaveBeenCalledTimes(1);
      expect(onInfoClick).toHaveBeenCalledTimes(1);
    });

    it("renders no buttons without handlers", () => {
      renderWithI18n(
        <Traits title="Cechy" traits={traits} earnedIds={["anarchism"]} />,
      );

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });

  describe("when a trait appears in the list", () => {
    it("fades it in", () => {
      renderWithI18n(
        <Traits
          title="Cechy"
          traits={traits}
          earnedIds={["monarchism", "anarchism", "pro-choice"]}
        />,
      );

      for (const item of screen.getAllByRole("listitem")) {
        expect(item).toHaveClass(...FADE_IN_CLASS_NAME.split(" "));
      }
    });
  });

  describe("given traits with a description", () => {
    const described: Orientation[] = [
      { ...proChoice, description: "Prawo do wyboru." },
      {
        ...proEuro,
        description: "Wspólna Europa.",
        fullDescription: "Dłużej.",
      },
      anarchism,
    ];
    const earnedIds = ["pro-choice", "pro-euro", "anarchism"];

    it("makes a button of each such pill, and none of the others", () => {
      renderWithI18n(<Traits traits={described} earnedIds={earnedIds} />);

      expect(
        screen.getAllByRole("button").map((button) => button.textContent),
      ).toEqual(["Pro-choice", "Pro-Euro"]);
      expect(getPill("Anarchizm").tagName).toBe("DIV");
    });

    it("opens the card of the trait, and closes it again", () => {
      renderWithI18n(<Traits traits={described} earnedIds={earnedIds} />);

      fireEvent.click(screen.getByRole("button", { name: "Pro-choice" }));

      expect(
        screen.getByRole("dialog", { name: "Pro-choice" }),
      ).toBeInTheDocument();
      expect(screen.getByText("Prawo do wyboru.")).toBeVisible();
      expect(
        screen.queryByRole("button", { name: "Porównaj" }),
      ).not.toBeInTheDocument();

      fireEvent.keyDown(document, { key: "Escape" });

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("opens the card of a trait only the other side holds", () => {
      renderWithI18n(
        <Traits
          traits={described}
          earnedIds={[]}
          comparison={{ orientation: friend, earnedIds: ["pro-euro"] }}
        />,
      );

      fireEvent.click(screen.getByRole("button"));

      expect(screen.getByRole("dialog", { name: "Pro-Euro" })).toBeVisible();
    });
  });

  describe("on a result screen that can compare with a trait", () => {
    it("opens even a trait with no description, and compares from its card", () => {
      const comparison = {
        canCompare: vi.fn((id: string) => id === "anarchism"),
        compare: vi.fn(),
      };

      renderWithI18n(
        <OrientationComparisonContext.Provider value={comparison}>
          <Traits traits={traits} earnedIds={["anarchism", "pro-choice"]} />
        </OrientationComparisonContext.Provider>,
      );

      expect(screen.getAllByRole("button")).toHaveLength(1);

      fireEvent.click(screen.getByRole("button", { name: "Anarchizm" }));
      fireEvent.click(screen.getByRole("button", { name: "Porównaj" }));

      expect(comparison.compare).toHaveBeenCalledWith("anarchism");
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });
});
