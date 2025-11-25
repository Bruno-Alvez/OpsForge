nn# OpsForge

Webhook delivery and monitoring platform built with Go, Next.js, and PostgreSQL.

## Stack

- **Backend**: Go 1.21 + Gin
- **Worker**: Go background jobs
- **Frontend**: Next.js 14 + TypeScript + TailwindCSS
- **Database**: PostgreSQL (Supabase compatible)
- **Observability**: Prometheus + OpenTelemetry + Grafana
- **Monorepo**: Turborepo

## Project Structure

```
repo/
 ├── apps/
 │     ├── api/         → Go + Gin HTTP service
 │     ├── worker/      → Go background jobs
 │     └── web/         → Next.js + TypeScript dashboard
 ├── internal/           → shared Go libraries
 ├── packages/
 │     ├── ui/          → shared UI library (shadcn + tailwind)
 │     ├── sdk-ts/      → TypeScript client SDK
 │     └── sdk-go/      → Go client SDK
 ├── infra/
 │     ├── migrations/  → SQL migrations (Supabase/PostgreSQL)
 │     └── dev/         → docker-compose, local tools
```

## Getting Started

### Prerequisites

- Go 1.21+
- Node.js 18+
- Docker & Docker Compose

### Setup

1. **Start infrastructure services:**
   ```bash
   docker-compose -f infra/dev/docker-compose.yml up -d
   ```

2. **Run migrations:**
   ```bash
   export DATABASE_URL=postgres://opsforge:opsforge@localhost:5432/opsforge?sslmode=disable
   psql $DATABASE_URL -f infra/migrations/001_init.sql
   ```

3. **Install dependencies:**
   ```bash
   npm install
   go mod download
   ```

4. **Set up environment variables:**
   ```bash
   cp apps/api/.env.example apps/api/.env
   cp apps/worker/.env.example apps/worker/.env
   cp apps/web/.env.example apps/web/.env.local
   ```

5. **Run all services:**
   ```bash
   make dev
   ```

   Or run individually:
   ```bash
   make api      # API server on :8080
   make worker   # Worker service
   make web      # Next.js on :3000
   ```

## Services

- **API**: `http://localhost:8080`
- **Web Dashboard**: `http://localhost:3000`
- **Prometheus**: `http://localhost:9090`
- **Grafana**: `http://localhost:3001` (admin/admin)
- **Adminer**: `http://localhost:8081`

## Commands

- `make api` - Run API server
- `make worker` - Run worker service
- `make web` - Run Next.js frontend
- `make dev` - Run all services
- `make migrate` - Run database migrations
- `make lint` - Run linters (Go, TypeScript)
- `make clean` - Clean build artifacts

## Observability

The platform includes comprehensive observability:

- **Prometheus metrics** exposed at `/metrics` on both API and Worker
- **OpenTelemetry** integration with Prometheus exporter
- **Grafana dashboards** for visualization

Metrics tracked:
- HTTP request duration and count
- Worker job execution duration and success/failure
- Database query duration
- Event delivery latency
- Retry/backoff metrics

## Development

### Go Development

The project uses:
- `golangci-lint` for linting
- Structured logging with `zap`
- `pgx` for database access

### TypeScript Development

The project uses:
- `biome` for formatting and linting
- `prettier` for code formatting
- Strict TypeScript configuration

## License

See LICENSE file.

