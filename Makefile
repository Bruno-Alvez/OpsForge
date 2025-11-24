.PHONY: help api worker web dev migrate lint clean

help:
	@echo "OpsForge - Available commands:"
	@echo "  make api      - Run API server"
	@echo "  make worker   - Run worker service"
	@echo "  make web      - Run Next.js frontend"
	@echo "  make dev      - Run all services (API, worker, web)"
	@echo "  make migrate  - Run database migrations"
	@echo "  make lint     - Run linters (Go, TypeScript)"
	@echo "  make clean    - Clean build artifacts"

api:
	@cd apps/api && go run .

worker:
	@cd apps/worker && go run .

web:
	@cd apps/web && npm run dev

dev:
	@echo "Starting all services..."
	@docker-compose -f infra/dev/docker-compose.yml up -d
	@make migrate
	@echo "Starting API, Worker, and Web..."
	@trap 'kill 0' EXIT; \
		cd apps/api && go run . & \
		cd apps/worker && go run . & \
		cd apps/web && npm run dev & \
		wait

migrate:
	@echo "Running migrations..."
	@psql $$DATABASE_URL -f infra/migrations/001_init.sql || echo "Migration failed. Check DATABASE_URL."

lint:
	@echo "Linting Go code..."
	@golangci-lint run ./...
	@echo "Linting TypeScript code..."
	@cd apps/web && npm run lint
	@cd packages/ui && npm run lint
	@cd packages/sdk-ts && npm run lint

clean:
	@rm -rf apps/*/dist apps/*/build apps/web/.next
	@rm -rf packages/*/dist packages/*/build
	@go clean -cache

