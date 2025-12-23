# OpsForge

> **Enterprise-Grade Observability Platform for Webhooks, Integrations, and Infrastructure**

[![Status](https://img.shields.io/badge/status-active%20development-yellow)](https://github.com)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

OpsForge is a comprehensive observability platform designed for modern DevOps teams. Monitor webhooks, APIs, and distributed infrastructure across multiple cloud providers with real-time insights, intelligent alerting, and advanced analytics.

## Project Status

**This project is currently under active development.** The frontend has been built from scratch with a premium, enterprise-grade design. Backend implementation is in progress.

### What's Working

- **Premium Frontend Dashboard** - Complete UI built with Next.js, TypeScript, and TailwindCSS
- **Authentication Screens** - Beautiful login/signup pages with glassmorphism design
- **Landing Page** - Professional SaaS landing page with pricing plans
- **Dashboard Features**:
  - Real-time infrastructure monitoring
  - Webhook management interface
  - Advanced analytics and charts
  - Alert configuration
  - SLO/SLI tracking
  - Log aggregation
  - User profile and settings

### In Development

-  Backend API implementation (Go + Gin)
-  Webhook delivery engine
-  Real-time WebSocket integration
-  Database migrations and schema
-  Authentication and authorization
-  Infrastructure monitoring workers

## Features

### Core Capabilities

- **Webhook Management** - Complete webhook lifecycle with retry policies, transformations, and monitoring
- **Infrastructure Monitoring** - Multi-cloud support (AWS, Azure, GCP) with real-time status tracking
- **Advanced Analytics** - Deep insights with latency distributions, failure heatmaps, and root cause analysis
- **Smart Alerting** - Intelligent alerts with anomaly detection and multi-channel notifications
- **SLO/SLI Tracking** - Service level objectives and indicators with error budget tracking
- **Log Aggregation** - Centralized log search and analysis
- **Real-time Updates** - Live metrics and event streaming

### Design Philosophy

- **Premium Aesthetic** - Dark theme inspired by GitHub, VSCode, and JetBrains IDEs
- **Glassmorphism** - Modern glass-effect UI components
- **Cinematic Animations** - Smooth, professional transitions using Framer Motion
- **Responsive Design** - Optimized for all screen sizes
- **Enterprise-Grade UX** - Clean, intuitive interface for professional teams

## Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: TailwindCSS
- **UI Components**: Shadcn/ui
- **Animations**: Framer Motion
- **Charts**: Recharts

### Backend (In Progress)
- **Language**: Go 1.21+
- **Framework**: Gin
- **Database**: PostgreSQL (Supabase compatible)
- **ORM**: pgx (no ORM, direct SQL)
- **Observability**: Prometheus + OpenTelemetry
- **Logging**: Zap

### Infrastructure
- **Monorepo**: Turborepo
- **Database**: PostgreSQL
- **Monitoring**: Prometheus + Grafana
- **Containerization**: Docker & Docker Compose

## Project Structure

```
OpsForge/
├── apps/
│   ├── api/              # Go + Gin HTTP service (in development)
│   ├── worker/           # Go background jobs (in development)
│   └── web/              # Next.js dashboard 
(complete)
├── internal/             # Shared Go libraries
├── packages/
│   ├── ui/              # Shared UI components
│   ├── sdk-ts/          # TypeScript client SDK
│   └── sdk-go/          # Go client SDK
├── infra/
│   ├── migrations/      # SQL migrations
│   └── dev/             # Docker Compose, local tooling
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- Go 1.21+ (for backend development)
- Docker & Docker Compose
- PostgreSQL (or use Supabase)

### Frontend Development

1. **Install dependencies:**
   ```bash
   cd apps/web
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   ```
   http://localhost:3000
   ```

### Backend Development (Coming Soon)

Backend services are currently in development. Once ready:

1. **Start infrastructure:**
   ```bash
   docker-compose -f infra/dev/docker-compose.yml up -d
   ```

2. **Run migrations:**
   ```bash
   export DATABASE_URL=postgres://opsforge:opsforge@localhost:5432/opsforge?sslmode=disable
   psql $DATABASE_URL -f infra/migrations/001_init.sql
   ```

3. **Run services:**
   ```bash
   make dev  # Runs API, Worker, and Web
   ```

## Documentation

- **Frontend**: Built with Next.js App Router, TypeScript, and TailwindCSS
- **Components**: Reusable UI components in `packages/ui`
- **Styling**: Custom glassmorphism utilities in `globals.css`

## Contributing

This project is in active development. Contributions are welcome once the core architecture is stabilized.

## License

See [LICENSE](LICENSE) file for details.

## Acknowledgments

- Design inspiration from GitHub, VSCode, and modern SaaS platforms
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)

---

**Note**: This project is under active development. Features and APIs may change without notice. The frontend is production-ready, but backend services are still being implemented.
