// @vitest-environment node
import { runInThisContext } from "node:vm";

import { transformSync } from "@babel/core";
import { type MessageDescriptor, setupI18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import { compileMessagesPlugin } from "./compileMessagesPlugin";

// Spelled in parts: written out, the imports would make this file a source of
// texts for the catalogues itself.
const LINGUI = ["@", "lingui"].join("");

const transform = (source: string, descriptorFields = "message") =>
  transformSync(source, {
    filename: "Example.tsx",
    configFile: false,
    babelrc: false,
    parserOpts: { plugins: ["typescript", "jsx"] },
    plugins: [
      ["@lingui/babel-plugin-lingui-macro", { descriptorFields }],
      compileMessagesPlugin,
    ],
  })?.code ?? "";

const readMessage = (expression: string): MessageDescriptor =>
  runInThisContext(
    transform(
      `import { msg, plural } from "${LINGUI}/core/macro"; ${expression};`,
    ),
  );

// The production app: no catalogue, and no compiler for a raw text.
const createAppI18n = () =>
  setupI18n({ locale: "pl", messages: { pl: {} } }).setMessagesCompiler(
    (text) => {
      throw new Error(`Not compiled: ${text}`);
    },
  );

describe("compileMessagesPlugin()", () => {
  describe("given messages and an app without a catalogue", () => {
    it("gives a plain text", () => {
      const message = readMessage("msg`Rozpocznij quiz`");

      expect(createAppI18n()._(message)).toBe("Rozpocznij quiz");
    });

    it("gives a text with a value", () => {
      const message = readMessage(
        "(({ name }) => msg`Cześć, ${name}!`)({ name: 'Ala' })",
      );

      expect(createAppI18n()._(message)).toBe("Cześć, Ala!");
    });

    it.each([
      [1, "1 pytanie"],
      [3, "3 pytania"],
      [5, "5 pytań"],
    ])("gives the Polish plural of %i", (count, text) => {
      const message = readMessage(
        `((count) => msg\`\${plural(count, { one: "# pytanie", few: "# pytania", many: "# pytań", other: "# pytania" })}\`)(${count})`,
      );

      expect(createAppI18n()._(message)).toBe(text);
    });

    it("lets a loaded catalogue win over the text of the source", () => {
      const message = readMessage("msg`Rozpocznij quiz`");
      const i18n = createAppI18n();

      i18n.loadAndActivate({
        locale: "en",
        messages: { [message.id]: ["Start the quiz"] },
      });

      expect(i18n._(message)).toBe("Start the quiz");
    });
  });

  describe("given a text written as JSX", () => {
    it("compiles it as well", () => {
      expect(
        transform(
          `import { Trans } from "${LINGUI}/react/macro"; const Example = ({ count }) => <Trans>Masz <b>{count}</b> pytań</Trans>;`,
        ),
      ).toContain('message: ["Masz <0>", ["count"], "</0> pytań"]');
    });
  });

  describe("given a message the app could not show", () => {
    it("fails when the macros left out its text", () => {
      expect(() =>
        transform(
          `import { msg } from "${LINGUI}/core/macro"; msg\`Rozpocznij quiz\`;`,
          "id-only",
        ),
      ).toThrow("This message has no source text.");
    });

    it("fails when its text does not compile", () => {
      expect(() =>
        transform(
          `import { msg } from "${LINGUI}/core/macro"; msg({ message: "Masz {count" });`,
        ),
      ).toThrow("This message does not compile");
    });
  });

  describe("given an object that is not a message", () => {
    it("leaves it as it is", () => {
      expect(transform('send({ message: "Masz {count" });')).toBe(
        'send({\n  message: "Masz {count"\n});',
      );
    });
  });
});
