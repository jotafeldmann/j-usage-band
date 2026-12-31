# Mods J Usage Band

A mod for [Claude Code](https://code.claude.com/docs) that keeps your usage in sight: a thin row right above the
prompt, always there, with the 5-hour limit, the weekly limit and how full the conversation's context is.

![The band above the prompt, with the 5h, Week and Context meters](docs/preview.png)

*Illustration of the band in the desktop app. Colors and spacing follow your theme.*

Bars turn to the warning color at 70% and to the error color at 90%. The mod only reads the figures Claude Code
already has: it makes no network requests and stores no files.

## Install

**In the desktop app:** click **+** next to the prompt box, then **Plugins**, **Add marketplace** with
`jotafeldmann/j-usage-band`, then **Add plugin**.

**At the prompt of a terminal session:**

```text
/plugin install j-usage-band --marketplace jotafeldmann/j-usage-band
```

Answer `y` to add the marketplace, then choose the user scope to have it in every session.

**From a shell:**

```bash
claude plugin install j-usage-band --marketplace jotafeldmann/j-usage-band
```

Then start a new session and send a message. If the band does not show, see
[Troubleshooting](docs/getting-started.md#troubleshooting).

## Develop

```bash
make test
```

`make` lists every command.

## More

- [Getting started, step by step](docs/getting-started.md)
- [Decisions](docs/decisions/README.md)
- [License: MIT](LICENSE)
