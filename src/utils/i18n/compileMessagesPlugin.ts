import type { NodePath, PluginObject, types } from "@babel/core";
import { createCompiledCatalog } from "@lingui/cli/api";

// Relative import: Vite loads this file for its config, where the `@` alias
// is not resolved.
import { DEFAULT_LANGUAGE } from "../../constants/common";

// The comment the Lingui macros put before every message they write.
const MESSAGE_MARK = /^\*?\s*i18n\s*$/;

const isMessage = ({ node }: NodePath<types.ObjectExpression>): boolean =>
  node.leadingComments?.some(({ value }) => MESSAGE_MARK.test(value)) ?? false;

const compileMessage = (message: string): unknown => {
  const { source, errors } = createCompiledCatalog(
    DEFAULT_LANGUAGE,
    { message },
    { namespace: "json" },
  );

  if (errors[0]) throw errors[0].error;

  return JSON.parse(source).messages.message;
};

/**
 * Babel plugin, run after the one of the Lingui macros: compiles the Polish
 * text of a message where the message stands, into the form `i18n._` takes
 * without a compiler. The text then ships in the chunk of the code that shows
 * it, and no page loads a Polish catalogue.
 *
 * The macros have to keep the text (`descriptorFields: "message"`); a message
 * without one fails the build, as it would show its id.
 */
export const compileMessagesPlugin = ({
  types: t,
}: {
  types: typeof types;
}): PluginObject => ({
  name: "mypolitics:compile-messages",
  visitor: {
    ObjectExpression(path) {
      if (!isMessage(path)) return;

      const property = path.node.properties.find(
        (candidate): candidate is types.ObjectProperty =>
          t.isObjectProperty(candidate) &&
          t.isIdentifier(candidate.key, { name: "message" }),
      );

      if (!property) {
        throw path.buildCodeFrameError("This message has no source text.");
      }

      // Compiled already: Babel visits a node again when it is moved.
      if (!t.isStringLiteral(property.value)) return;

      try {
        property.value = t.valueToNode(compileMessage(property.value.value));
      } catch (error) {
        throw path.buildCodeFrameError(
          `This message does not compile: ${String(error)}`,
        );
      }
    },
  },
});
