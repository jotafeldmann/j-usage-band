# ADR-001: no Node project

**Date:** 2026-12-31
**Status:** accepted.
**Context:** the default for J's projects is TypeScript on Node, with `package.json` and `.nvmrc`. Claude Code loads a mod's `.tsx` itself, and has its own validator and test runner.

## Decision

TypeScript, with no `package.json`, no `.nvmrc` and no dependencies. `claude plugin validate` and `claude plugin test` are the checks.

## Rejected

- **A `package.json` only for scripts:** it would add a Node version to maintain for code Node never runs.

## Consequences

Development needs the `claude` command. The Makefile looks for it in the `PATH` and then in the desktop app's folder on Linux.
