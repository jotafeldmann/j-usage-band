# Mods J Usage Band. Run `make` (or `make help`) to list everything.
#
# How this file documents itself:
#   ##@ Title          starts a group in the listing
#   target: ## summary the one-line description shown by `make help`
#   #> text            lines right above a target: details and examples, shown by
#                      `make help T=target` (one) or `make help-all` (all)
# Plain text, so it also works with grep:  grep -E '^[a-z-]+:.*##' Makefile

SHELL := bash
.DEFAULT_GOAL := help

# The claude command: from the PATH, else the newest one the desktop app downloaded on Linux.
CLAUDE ?= $(or $(shell command -v claude),$(shell ls -t $(HOME)/.config/Claude/claude-code/*/*/claude 2>/dev/null | head -1),claude)
CHROME ?= google-chrome

# Colours only on a terminal, so `make help | grep x` stays clean text.
HELP_COLOR := $(shell [ -t 1 ] && echo 1 || echo 0)
define HELP_AWK
function flush() { n = 0 }
/^##@/ { if (mode != "one") printf "\n%s%s%s\n", B, substr($$0, 5), R; next }
/^#>/ { doc[++n] = substr($$0, 4); next }
/^[a-zA-Z0-9_-]+:.*## / {
  split($$0, parts, ":.*## "); name = parts[1]; desc = parts[2]
  if (mode == "one" && name != target) { flush(); next }
  printf "  %smake %-16s%s %s\n", C, name, R, desc
  if (mode != "list") for (i = 1; i <= n; i++) printf "      %s\n", doc[i]
  if (mode != "list" && n > 0) printf "\n"
  found = 1; flush(); next
}
{ flush() }
END { if (mode == "one" && !found) { print "unknown target: " target " (see `make help`)" } }
endef
export HELP_AWK
HELP_ARGS = -v mode=$(1) -v target="$(T)" $(if $(filter 1,$(HELP_COLOR)),-v C='\033[36m' -v B='\033[1m' -v R='\033[0m',-v C= -v B= -v R=)

##@ Getting started
.PHONY: doctor install uninstall start
doctor: ## Check that the claude command is there
	@"$(CLAUDE)" --version

#> Installs the published version from GitHub. Not needed when settings.json already loads this folder.
install: ## Install the mod in Claude Code
	"$(CLAUDE)" plugin install j-usage-band --marketplace jotafeldmann/j-usage-band

uninstall: ## Remove the installed mod
	"$(CLAUDE)" plugin uninstall j-usage-band

#> The mod is loaded for this one session only.
start: ## Open a terminal session with the mod loaded from this folder
	"$(CLAUDE)" --plugin-dir .

##@ Tests and quality
.PHONY: test lint ci preview
test: ## Run the tests of the mod
	"$(CLAUDE)" plugin test .

lint: ## Check the manifest and the module as Claude Code will read them
	"$(CLAUDE)" plugin validate .

ci: lint test ## Everything that must be green before committing

preview: ## Redraw docs/preview.png from docs/preview.html (needs Chrome)
	$(CHROME) --headless --hide-scrollbars --force-device-scale-factor=2 --window-size=720,150 \
	  --screenshot=docs/preview.png "file://$(CURDIR)/docs/preview.html"

##@ Help
.PHONY: help help-all
help: ## List the commands. Details of one: make help T=start
	@$(if $(T),,echo)
	@awk $(call HELP_ARGS,$(if $(T),one,list)) "$$HELP_AWK" $(MAKEFILE_LIST)
	@$(if $(T),,echo "  Details and examples: make help T=<target>   |   everything: make help-all")

help-all: ## List the commands with details and examples
	@awk $(call HELP_ARGS,all) "$$HELP_AWK" $(MAKEFILE_LIST)

# Shared targets from the ai repository: usage, decisions, ai-audit.
# The leading `-` keeps this project working on a machine without ai. See docs/sharing.md in ai.
-include $(HOME)/workspace/ai/make/ai.mk
