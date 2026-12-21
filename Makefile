# claudecommunity.at - local development helpers
#
# Claude Community Austria, Vienna chapter. Hugo site, custom layouts,
# no theme, no Hugo modules, no npm.
#
# Requires Hugo Extended 0.169.0 (must match HUGO_VERSION in
# .github/workflows/deploy.yml and ci.yml) and Python 3.
# Install / update:  brew install hugo
#
# Run `make` or `make help` to list targets.

HUGO   ?= hugo
PYTHON ?= python3
PORT   ?= 1314
# Interface the dev server binds to. 127.0.0.1 keeps it on this machine.
# For phone testing on your LAN: make dev BIND=0.0.0.0
BIND   ?= 127.0.0.1

.DEFAULT_GOAL := help
.PHONY: help dev serve build check linkcheck placeholders assets neutral-assets audit secrets preflight version clean kit qr event-slides

help: ## List available targets
	@grep -E '^[a-z-]+:.*## ' $(MAKEFILE_LIST) | sort | \
		awk 'BEGIN{FS=":.*## "}{printf "  make %-15s %s\n", $$1, $$2}'

dev: ## Dev server on the first free port at/above 1314 (live reload, renders in memory so public/ stays untouched)
	@port=$(PORT); \
	while lsof -iTCP:$$port -sTCP:LISTEN >/dev/null 2>&1; do \
		echo ">> port $$port in use, trying $$((port+1))"; port=$$((port+1)); \
	done; \
	echo ">> serving on http://localhost:$$port  (Ctrl-C to stop)"; \
	echo ">> German version: http://localhost:$$port/de/"; \
	exec $(HUGO) server -D --port $$port --disableFastRender --renderToMemory --bind $(BIND)

serve: dev ## Alias for `make dev`

build: ## Production build into public/
	@$(HUGO) --gc --minify --cleanDestinationDir

check: ## Build, fail on any warning/deprecation/error, then check every internal link
	@out=$$($(HUGO) --gc --minify --cleanDestinationDir 2>&1); status=$$?; echo "$$out"; \
	if [ $$status -ne 0 ]; then echo ">> FAIL: hugo exited with $$status"; exit 1; fi; \
	if echo "$$out" | grep -iqE 'warn|deprecat|error'; then \
		echo ">> FAIL: warnings/deprecations/errors found"; exit 1; \
	else echo ">> OK: clean build"; fi
	@$(MAKE) --no-print-directory linkcheck
	@$(PYTHON) scripts/kit-zip.py --check
	@$(PYTHON) scripts/qr.py --check

kit: ## Rebuild the Ambassador kit zip from kit/claude-community-chapter-site/ (make check fails while it is out of date)
	@$(PYTHON) scripts/kit-zip.py

qr: ## Redraw the QR codes of the prompt cards and the event page (needs uv; make check fails while they are out of date)
	@uv run --quiet --with segno $(PYTHON) scripts/qr.py

event-slides: ## Export an event deck for its page: make event-slides EVENT=vienna-conversation DECK=/path/to/deck.pdf (needs uv)
	@test -n "$(EVENT)" -a -n "$(DECK)" || { echo "usage: make event-slides EVENT=vienna-conversation DECK=/path/to/deck.pdf"; exit 1; }
	@uv run --quiet --with pymupdf --with pillow $(PYTHON) scripts/event-assets.py "$(EVENT)" "$(DECK)"

linkcheck: ## Check that every internal href/src in public/ resolves (including #fragments)
	@$(PYTHON) scripts/linkcheck.py public

placeholders: ## Fail if a built page still shows a 'TODO (name):' line (the deploy workflow runs this after make check)
	@if grep -rIl --include='*.html' 'TODO (' public/; then \
		echo ">> FAIL: the pages above still show TODO placeholders. Fill them in before deploying (README.md, Still a placeholder)."; exit 1; \
	else echo ">> OK: no TODO placeholders in public/"; fi

assets: ## Regenerate the Vienna brand plates and their web versions (needs the city-community-assets skill, uv, cwebp)
	@./scripts/brand-assets.sh

neutral-assets: ## Regenerate the neutral og image and touch icon used when params.brand_plates = false (needs uv)
	@uv run --quiet --with pillow $(PYTHON) scripts/neutral-assets.py

sessions: ## Import a Sessionize export for voting: make sessions FILE=export.xlsx ROUND=2027-01 [CLOSED=1]
	@test -n "$(FILE)" -a -n "$(ROUND)" || { echo "usage: make sessions FILE=export.xlsx ROUND=2027-01 [CLOSED=1]"; exit 1; }
	uv run --with openpyxl python3 scripts/sessionize-import.py "$(FILE)" --round "$(ROUND)" $(if $(CLOSED),--closed,)

worker-test: ## Run the voting Worker tests (Node built-in test runner, no dependencies)
	node --test worker/test/index.test.mjs

audit: ## Security-audit every GitHub Actions workflow with zizmor
	@tok=$$(gh auth token 2>/dev/null); \
	if [ -n "$$tok" ]; then GH_TOKEN="$$tok" zizmor .github/workflows/; \
	else echo "(no gh token found; running offline audit only)"; zizmor --offline .github/workflows/; fi

secrets: ## Scan for leaked secrets with gitleaks (git history + working tree)
	@if git rev-parse --git-dir >/dev/null 2>&1; then \
		echo ">> scanning git history..."; gitleaks detect --source . --redact --no-banner; \
	else echo ">> no git repository yet, skipping history scan"; fi
	@echo ">> scanning working tree (uncommitted + untracked)..."; gitleaks detect --source . --no-git --redact --no-banner
	@echo ">> no leaks found"

preflight: check worker-test audit secrets ## Full pre-push gate: clean build + linkcheck + zizmor + gitleaks
	@echo ">> preflight passed: build clean, links resolve, workflows audited, no secrets"

version: ## Show the toolchain versions this repo expects
	@$(HUGO) version
	@$(PYTHON) --version
	@zizmor --version 2>/dev/null || echo "zizmor: not installed"
	@gitleaks version 2>/dev/null || echo "gitleaks: not installed"

clean: ## Remove all generated output (regenerate with `make build`)
	rm -rf public resources/_gen .hugo_build.lock
	@echo ">> clean"
