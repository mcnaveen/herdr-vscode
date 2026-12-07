# herdr-vscode

A mod for the Herdr desktop app. It opens VS Code in a Herdr tab. It runs [terminal-code](https://github.com/zenbu-labs/terminal-code) (`tode`).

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

## Limits

- It works on this computer only. A space on another machine shows an error.
- `tode` is not installed by the mod.
