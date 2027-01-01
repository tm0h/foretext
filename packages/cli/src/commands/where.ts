/** `foretext where` — show resolved paths and current default scope. */
import { Effect, Option } from "effect";
import { terminal } from "@foretext/core";
import { NoteStore } from "@foretext/core";
import { resolveScope } from "@foretext/core";
import {
  globalRoot,
  globalNotesDir,
  globalConfigPath,
  projectNotesDir,
  projectConfigPath,
} from "@foretext/core";
import { out } from "../io.js";

export const whereCommand = () =>
  Effect.gen(function* () {
    const store = yield* NoteStore;
    const projectRoot = yield* store.projectRoot();
    const scope = resolveScope(undefined, projectRoot);

    yield* out(terminal.bold("Current scope:    ") + terminal.cyan(scope));
    yield* out(terminal.bold("CWD:              ") + process.cwd());
    yield* out("");
    yield* out(terminal.bold("Personal (global)"));
    yield* out(`  root:     ${globalRoot()}`);
    yield* out(`  config:   ${globalConfigPath()}`);
    yield* out(`  notes:    ${globalNotesDir()}`);
    yield* out("");
    yield* out(terminal.bold("Project"));
    if (Option.isSome(projectRoot)) {
      const root = projectRoot.value;
      yield* out(`  root:     ${terminal.cyan(root)}`);
      yield* out(`  config:   ${projectConfigPath(root)}`);
      yield* out(`  notes:    ${projectNotesDir(root)}`);
    } else {
      yield* out(terminal.gray("  (no project memory store initialized here)"));
    }
  });
