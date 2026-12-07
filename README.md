# herdr-vscode

A mod for the Herdr desktop app. It opens VS Code in a Herdr tab. It runs [terminal-code](https://github.com/zenbu-labs/terminal-code) (`tode`).

![VS Code in a Herdr tab](screenshot.png)

## Install

```sh
curl -fsSL https://tode.sh/install | bash
ln -s "$PWD" ~/.config/herdr-app/mods/vscode
```

## Use

Press `cmd+shift+p` and select **Open VS Code here**. The mod opens the folder of the focused terminal in a new tab.

To add a key, put this in `~/.config/herdr-app/keys.json`:

```json
"global": { "cmd-shift-v": "mod.open:vscode" }
```

## Why the mod sets `PIXEL_SKIP_GRAPHICS_CHECK=1`

`tode` asks the terminal if it can show Kitty graphics. Herdr terminals show Kitty graphics but do not answer this query. So `tode` stops with "Unsupported terminal". The mod skips the check.

`tode` also reads the pane size in pixels. Herdr reports logical pixels. `tode` divides them by the Retina scale, so the UI looks 2x too big. The mod sets `PIXEL_DISPLAY_SCALE=1` to fix this.

## Known limitations

- It works on this computer only. A space on another machine shows an error.
- The mod does not install `tode`. Install it first.
- Tested on macOS (Apple silicon) only. The `PIXEL_DISPLAY_SCALE=1` fix is for Retina screens. Other screens are not tested.
- VS Code is a picture drawn with Kitty graphics, not a real web view. Herdr mods cannot use a web view.
- `cmd+-` and `cmd+=` zoom the Herdr UI, not VS Code. Herdr takes these keys first.
- Some keys can clash with Herdr keys. Run `tode --shortcut-setup` to fix this.
- The mod relies on two env vars of `tode` (`PIXEL_SKIP_GRAPHICS_CHECK`, `PIXEL_DISPLAY_SCALE`). A `tode` update can change them. Tested with `tode` v0.4.7.
- Each run opens a new tab. The mod does not reuse an open VS Code tab.
- The mod opens the folder of the focused terminal. If no terminal has focus, it uses the folder of the space.
