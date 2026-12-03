# tabby-alt-arrows

A [Tabby](https://tabby.sh) plugin that makes **Alt+Up** and **Alt+Down** send the real Alt escape sequences, so byobu and tmux bindings like `M-Up` / `M-Down` work in Tabby the same way they do in kitty, Konsole, GNOME Terminal or any other terminal.

**Only needed on Linux and Windows.** On macOS, Tabby already sends the correct sequences.

## The problem

Tabby is built on xterm.js, which on Linux and Windows rewrites Alt+Up/Down into Ctrl+Up/Down before sending them to the shell:

| Key      | Expected sequence | What xterm.js sends |
|----------|-------------------|---------------------|
| Alt+Up   | `ESC[1;3A`        | `ESC[1;5A`          |
| Alt+Down | `ESC[1;3B`        | `ESC[1;5B`          |

The program running in the terminal never sees the Alt key. As a result:

- byobu's session switching (Alt+Up / Alt+Down) does nothing,
- any tmux, vim, emacs or shell binding on `M-Up` / `M-Down` stops working.

Tabby has no setting to turn this behavior off, and the `altIsMeta` option does not affect it.

## How it works

The plugin listens for Alt+Up and Alt+Down before xterm.js handles them. When the focus is inside a terminal, it stops the key event and sends `ESC[1;3A` / `ESC[1;3B` directly to the focused terminal session. Split panes are supported: the sequence goes to the pane that has focus.

No other keys are touched, and nothing happens when the focus is outside a terminal (settings, dialogs, and so on).

## Installation

### From Tabby

1. Open **Settings > Plugins**.
2. Search for `alt-arrows`.
3. Click **Install**.
4. Restart Tabby.

### Manually

```sh
# Linux
cd ~/.config/tabby/plugins
# Windows
cd %APPDATA%\tabby\plugins

npm install tabby-alt-arrows
```

Then fully close and reopen Tabby.

## Verify it works

Run `cat -v` in a Tabby terminal and press Alt+Up:

- `^[[1;3A` means the plugin is active.
- `^[[1;5A` means the plugin is not loaded. Check that it appears under **Settings > Plugins > Installed**, and look for errors in the developer console (`Ctrl+Shift+I`).

## Uninstall

Remove it from **Settings > Plugins > Installed**, or run `npm uninstall tabby-alt-arrows` inside the Tabby plugins folder, then restart Tabby.

## Compatibility

- **Linux:** affected, plugin required. Tested on Tabby 1.0.231.
- **Windows:** affected, plugin required.
- **macOS:** not affected, the plugin is not needed. If installed anyway, it does nothing harmful: it sends the same sequences Tabby already sends there.

## License

Copyright (C) 2026 Claudio Bo

This plugin is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version.

In short: use it, change it and share it however you like, but if you distribute a modified version, you must release its source code under the same license. See [LICENSE](LICENSE) for the full text.
