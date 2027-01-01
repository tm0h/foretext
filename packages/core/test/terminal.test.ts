import { expect, it, vi, afterEach } from "vite-plus/test";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetModules();
});

it("keeps piped output plain unless color is forced", async () => {
  const { terminal } = await import("../src/terminal.js");
  vi.stubEnv("FORCE_COLOR", undefined);
  vi.stubGlobal("process", { ...process, stdout: { isTTY: false } });
  expect(terminal.bold("id")).toBe("id");
  vi.stubEnv("FORCE_COLOR", "1");
  expect(terminal.bold("id")).toBe("\x1b[1mid\x1b[22m");
  expect(terminal.gray("tag")).toBe("\x1b[90mtag\x1b[39m");
});

it("respects NO_COLOR on a color terminal", async () => {
  const { terminal } = await import("../src/terminal.js");
  vi.stubEnv("FORCE_COLOR", undefined);
  vi.stubEnv("NO_COLOR", "1");
  vi.stubGlobal("process", { ...process, stdout: { isTTY: true, hasColors: () => true } });
  expect(terminal.green("ok")).toBe("ok");
});

it("keeps plain-text commands unstyled even when color is forced", async () => {
  const { terminal } = await import("../src/terminal.js");
  vi.stubEnv("FORCE_COLOR", "1");
  terminal.disable();
  expect(terminal.red("warning")).toBe("warning");
});
