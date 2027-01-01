/** `foretext remove <id>` */
import { Effect } from "effect";
import { terminal } from "@foretext/core";
import { NoteStore } from "@foretext/core";
import { resolveScope } from "@foretext/core";
import { isInteractive, promptConfirm } from "../interactive.js";
import { out } from "../io.js";

export const removeCommand = (id: string, opts: { scope?: string; yes?: boolean }) =>
  Effect.gen(function* () {
    const store = yield* NoteStore;
    const projectRoot = yield* store.projectRoot();
    const scope = resolveScope(opts.scope, projectRoot);

    const mem = yield* store.get(scope, id);
    if (!opts.yes) {
      const tty = yield* isInteractive();
      if (tty) {
        const ok = yield* promptConfirm(`Delete [${mem.id}] "${mem.title}"?`, false);
        if (!ok) {
          yield* out(terminal.gray("Cancelled."));
          return;
        }
      }
    }
    yield* store.remove(scope, id);
    yield* out(terminal.green("✓ Deleted ") + terminal.bold(`[${mem.id}]`) + ` ${mem.title}`);
  });
