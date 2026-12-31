# ADR-002: a row above the prompt

**Date:** 2026-12-31
**Status:** accepted.
**Context:** the usage has to be in sight all the time, in the desktop app too.

## Decision

Draw a row in the `AbovePrompt` band. It has no close button, and shows `–` while there is no reading, so it never disappears by itself.

## Rejected

- **A side pane:** it takes width, and can be closed or hidden behind another tab.
- **A `statusLine` script:** made for the terminal.

## Consequences

It takes one line of height in every session. It yields to a Claude Code survey, which uses the same place.
