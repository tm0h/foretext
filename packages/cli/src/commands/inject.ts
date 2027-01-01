/** `foretext inject` — print the agent-injection snippet for a system prompt. */
import { Effect } from "effect";
import { terminal } from "@foretext/core";
import { injectSnippet } from "@foretext/core";
import { out } from "../io.js";

export const injectCommand = () =>
  Effect.gen(function* () {
    terminal.disable(); // plain text, for copy/paste
    yield* out(injectSnippet());
  });
