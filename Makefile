# NekoClub — convenience runner. Run from the repo root.
# `make agents` runs the four agents sequentially in order.
.PHONY: help setup db scout judge japan news agents lint web build test

help:
	@echo "NekoClub make targets:"
	@echo "  make setup    - install deps (uv sync + pnpm install)"
	@echo "  make db       - create web/data/nekoclub.db + apply db/schema.sql"
	@echo "  make agents   - run scout -> judge -> japan -> news (in order)"
	@echo "  make scout    - fetch images + YouTube videos"
	@echo "  make judge    - score un-scored items"
	@echo "  make japan    - recreate one Japanese post"
	@echo "  make news     - summarise worldwide cat news (wholesome only)"
	@echo "  make lint     - ruff check + format (agents)"
	@echo "  make web      - run the Next.js dev server (http://localhost:3000)"
	@echo "  make build    - production build of the web app"
	@echo "  make test     - production build + Playwright e2e suite (headless)"

setup:
	cd agents && uv sync
	cd web && pnpm install

db:
	cd agents && uv run python -c "from newsroom import db; db.connect(); print(f'db ready: {db.DB_PATH}')"

scout:
	cd agents && uv run python -m newsroom.scout

judge:
	cd agents && uv run python -m newsroom.judge

japan:
	cd agents && uv run python -m newsroom.japan

news:
	cd agents && uv run python -m newsroom.news

# Run every agent sequentially, in dependency order (scout feeds judge).
agents: scout judge japan news
	@echo "All agents finished."

lint:
	cd agents && uv run ruff check . && uv run ruff format .

web:
	cd web && pnpm dev

build:
	cd web && pnpm build

# Headless e2e run against the committed db (same as CI).
# Visible runs: cd web && pnpm test:e2e:ui (inspector) or pnpm test:e2e:headed.
test:
	cd web && pnpm build && pnpm exec playwright test
