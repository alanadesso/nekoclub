# NekoClub — convenience runner. Run from the repo root.
# `make agents` runs the four agents sequentially in order.
.PHONY: help setup scout judge japan news agents lint web build

help:
	@echo "NekoClub make targets:"
	@echo "  make setup    - install deps (uv sync + pnpm install)"
	@echo "  make agents   - run scout -> judge -> japan -> news (in order)"
	@echo "  make scout    - fetch images + YouTube videos"
	@echo "  make judge    - score un-scored items"
	@echo "  make japan    - recreate one Japanese post"
	@echo "  make news     - summarise worldwide cat news (wholesome only)"
	@echo "  make lint     - ruff check + format (agents)"
	@echo "  make web      - run the Next.js dev server (http://localhost:3000)"
	@echo "  make build    - production build of the web app"

setup:
	cd agents && uv sync
	cd web && pnpm install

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
