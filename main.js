// Opens VS Code for the focused terminal's folder in a Herdr pane. It runs
// terminal-code (`tode`), which draws VS Code with the Kitty graphics protocol.
// Herdr terminals show Kitty graphics but do not answer the graphics query that
// `tode` sends first. So the mod sets PIXEL_SKIP_GRAPHICS_CHECK=1.
//
// Run it with `mod.open {name: "vscode"}`: from the palette, a key, or a button.
import { View } from "gpui-kit";
import { v_flex } from "gpui-base";
import { closeOverlay, focused, home, props, run, spaces, theme } from "herdr";
import { div } from "gpui-kit";

const quote = (s) => `'${s.replaceAll("'", `'\\''`)}'`;

export default class VsCode extends View {
  init(_props, _cx) {
    const f = focused();
    const space = spaces().find((s) => s.id === f?.space) ?? spaces().find((s) => s.active);
    this.folder = f?.cwd || space?.folder || "";
    this.error = null;
    if (space?.machine) this.error = "VS Code runs on this computer. This space is on another machine.";
    else if (!this.folder) this.error = "This space has no folder yet.";
    if (this.error) return;
    const tode = `${home()}/.local/bin/tode`;
    run("terminal.open", {
      argv: ["sh", "-c", `PIXEL_SKIP_GRAPHICS_CHECK=1 PIXEL_DISPLAY_SCALE=1 exec ${quote(tode)} ${quote(this.folder)}`],
      name: "VS Code",
      place: "tab",
      folder: this.folder,
    });
    closeOverlay(props().overlay);
  }

  render() {
    const t = theme();
    return v_flex().id("vscode").size_full().p(16).gap(6).justify_center().bg(t.popover).text_size(13)
      .child(div().text_color(this.error ? t.blocked : t.foreground).font_semibold().child(this.error ? "Could not open VS Code" : "Opening VS Code…"))
      .child(div().text_size(12).text_color(t.muted).child(this.error ?? this.folder));
  }
}
