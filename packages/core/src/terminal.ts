import * as util from "node:util";

type Style = "blue" | "bold" | "cyan" | "gray" | "green" | "magenta" | "red" | "yellow";

let disabled = false;

function useColor() {
  const { FORCE_COLOR, NO_COLOR, NODE_DISABLE_COLORS } = process.env;
  if (FORCE_COLOR !== undefined) return ["", "true", "1", "2", "3"].includes(FORCE_COLOR);
  return !NO_COLOR && !NODE_DISABLE_COLORS && process.stdout.isTTY && process.stdout.hasColors();
}

const style = (name: Style) => (text: string) => {
  if (!text || disabled || !useColor()) return text;
  if (util.styleText) return util.styleText(name, text, { validateStream: false });

  // Node 20 before 20.12 and Node 21 before 21.7 lack styleText.
  const codes = util.inspect.colors[name];
  if (!codes) return text;
  const [open, close] = codes;
  return `\x1b[${open}m${text}\x1b[${close}m`;
};

export const terminal = {
  disable() {
    disabled = true;
  },
  blue: style("blue"),
  bold: style("bold"),
  cyan: style("cyan"),
  gray: style("gray"),
  green: style("green"),
  magenta: style("magenta"),
  red: style("red"),
  yellow: style("yellow"),
};
