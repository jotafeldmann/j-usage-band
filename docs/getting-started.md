# Getting started

## Requirements

- Claude Code with support for mods (hooks modules). Tested on 2.1.358, on Linux.
- A Claude subscription, for the `5h` and `Week` meters. Without one they stay at `–`; `Context` still works.
- To develop: `make`, and Google Chrome only to redraw the preview image.

## Install

Follow the [README](../README.md#install). A mod loads when a session starts, so sessions that were already open do
not show it: quit the app and open it again, or start a new session and send a message.

## Reading the band

| Meter     | What it shows                                        |
| --------- | ---------------------------------------------------- |
| `5h`      | How much of the 5-hour plan limit is used            |
| `Week`    | How much of the weekly plan limit is used            |
| `Context` | How full the context window of this conversation is  |

A `–` means Claude Code has no reading yet. In a new session the limits can take until the first reply to arrive.

## Run from a clone

```bash
make start
```

Opens a terminal session with the mod loaded from this folder, for that session only.

To load the clone in every session, the desktop app's included, add this to `~/.claude/settings.json` and reopen the
app. Do not also install the plugin, or it will be loaded from two places.

```json
{ "env": { "CLAUDE_CODE_PLUGIN_DIRS": "~/path/to/j-usage-band" } }
```

## Troubleshooting

- **No band at all:** the session started before the mod was installed. Quit the app fully and open it again.
- **Only `–`:** send a message; the figures arrive with the reply.
- **The band is gone for a moment:** a Claude Code survey uses the same place. The band comes back after it.

## Uninstall

```bash
make uninstall
```

If you loaded a clone through `settings.json`, remove that line instead.

## What each command hides

| Command          | Long form                                                                    |
| ---------------- | ---------------------------------------------------------------------------- |
| `make install`   | `claude plugin install j-usage-band --marketplace jotafeldmann/j-usage-band` |
| `make uninstall` | `claude plugin uninstall j-usage-band`                                       |
| `make start`     | `claude --plugin-dir .`                                                      |
| `make lint`      | `claude plugin validate .`                                                   |
| `make test`      | `claude plugin test .`                                                       |
| `make preview`   | headless Chrome takes a picture of `docs/preview.html`                       |
