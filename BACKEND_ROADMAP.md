# OpsForge - Backend Roadmap para Plataforma Enterprise

## 🎯 Objetivo
Implementar toda a infraestrutura backend necessária para suportar uma plataforma DevOps enterprise-grade.

---

## ✅ Já Implementado (Backend)

- ✅ Estrutura básica (Gin, pgx, zap)
- ✅ Observability básica (Prometheus, OpenTelemetry)
- ✅ CRUD de Projects
- ✅ Migrations básicas (tenants, projects, endpoints, events, deliveries, monitors)
- ✅ Health check endpoint
- ✅ Estrutura de controllers/usecases/repositories

---

## 🚨 O QUE FALTA NO BACKEND (Crítico)

### 1. **Autenticação e Autorização** 🔐
**Status:** ❌ Não implementado | **Prioridade:** CRÍTICA

**O que precisa:**
```go
// Endpoints necessários:
POST /api/v1/auth/login
POST /api/v1/auth/signup
POST /api/v1/auth/refresh
POST /api/v1/auth/logout
GET  /api/v1/auth/me

// Middleware de autenticação
// JWT tokens
// Refresh tokens
// Password hashing (bcrypt)
// Rate limiting por IP
```

**Migrations necessárias:**
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY,
    tenant_id UUID REFERENCES tenants(id),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    name VARCHAR(255),
    avatar_url TEXT,
    role VARCHAR(50) DEFAULT 'member', -- owner, admin, developer, viewer
    created_at TIMESTAMPTZ,
    updated_at TIMESTAMPTZ
);

CREATE TABLE sessions (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    token TEXT UNIQUE NOT NULL,
    refresh_token TEXT UNIQUE,
    expires_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ
);
```

**Por que é crítico:**
- Sem auth, não há segurança
- Multi-user é impossível
- RBAC não funciona

---

### 2. **CRUD Completo de Entidades** 📝
**Status:** ⚠️ Parcial (só Projects) | **Prioridade:** CRÍTICA

**O que falta:**
```go
// Endpoints
GET    /api/v1/endpoints
POST   /api/v1/endpoints
GET    /api/v1/endpoints/:id
PUT    /api/v1/endpoints/:id
DELETE /api/v1/endpoints/:id

GET    /api/v1/events
GET    /api/v1/events/:id
POST   /api/v1/events (webhook receiver)

GET    /api/v1/monitors
POST   /api/v1/monitors
GET    /api/v1/monitors/:id
PUT    /api/v1/monitors/:id
DELETE /api/v1/monitors/:id

GET    /api/v1/deliveries
GET    /api/v1/deliveries/:id
POST   /api/v1/deliveries/:id/retry
```

**Por que é crítico:**
- Frontend precisa de dados reais
- Sem endpoints, frontend é só mock

---

### 3. **Webhook Delivery Engine** 🚀
**Status:** ❌ Não implementado | **Prioridade:** CRÍTICA

**O que precisa:**
```go
// Worker que processa deliveries
// Retry logic com exponential backoff
// Rate limiting
// Timeout handling
// Signature verification
// Payload transformation
```

**Estrutura necessária:**
```go
// apps/worker/jobs/webhook_delivery.go
type WebhookDeliveryJob struct {
    EventID   uuid.UUID
    EndpointID uuid.UUID
    Payload   map[string]interface{}
    Headers   map[string]string
    RetryCount int
}

// Retry policies
type RetryPolicy struct {
    MaxAttempts int
    BackoffType string // exponential, linear, fixed
    InitialDelay time.Duration
    MaxDelay time.Duration
}
```

**Por que é crítico:**
- É o core da plataforma
- Sem delivery, não há valor

---

### 4. **Sistema de Alertas** 🔔
**Status:** ❌ Não implementado | **Prioridade:** ALTA

**O que precisa:**
```sql
CREATE TABLE alerts (
    id UUID PRIMARY KEY,
    tenant_id UUID REFERENCES tenants(id),
    name VARCHAR(255) NOT NULL,
    condition_type VARCHAR(50), -- threshold, anomaly, downtime
    metric VARCHAR(100), -- latency, error_rate, uptime
    threshold_value DECIMAL,
    comparison VARCHAR(10), -- >, <, >=, <=
    enabled BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ
);

CREATE TABLE alert_rules (
    id UUID PRIMARY KEY,
    alert_id UUID REFERENCES alerts(id),
    endpoint_id UUID REFERENCES endpoints(id),
    monitor_id UUID REFERENCES monitors(id),
    project_id UUID REFERENCES projects(id)
);

CREATE TABLE alert_notifications (
    id UUID PRIMARY KEY,
    alert_id UUID REFERENCES alerts(id),
    type VARCHAR(50), -- email, slack, discord, pagerduty, webhook
    config JSONB, -- { webhook_url, channel, etc }
    enabled BOOLEAN DEFAULT true
);

CREATE TABLE alert_events (
    id UUID PRIMARY KEY,
    alert_id UUID REFERENCES alerts(id),
    status VARCHAR(50), -- triggered, resolved, acknowledged
    value DECIMAL,
    message TEXT,
    created_at TIMESTAMPTZ
);
```

**Backend necessário:**
```go
// Alert evaluation engine
// Runs every N seconds
// Checks conditions
// Triggers notifications
// Tracks state (firing/resolved)
```

---

### 5. **WebSocket Server para Real-time** ⚡
**Status:** ❌ Não implementado | **Prioridade:** ALTA

**O que precisa:**
```go
// WebSocket hub
type Hub struct {
    clients map[*Client]bool
    broadcast chan []byte
    register chan *Client
    unregister chan *Client
}

// Broadcast events in real-time
// Live metrics updates
// Alert notifications
// Event streaming
```

**Endpoints:**
```
WS /api/v1/ws/events
WS /api/v1/ws/metrics
WS /api/v1/ws/alerts
```

**Por que é crítico:**
- Frontend precisa de real-time
- "Wow factor" visual

---

### 6. **Infrastructure Monitoring Backend** 🖥️
**Status:** ❌ Não implementado | **Prioridade:** ALTA

**O que precisa:**
```sql
CREATE TABLE infrastructure_services (
    id UUID PRIMARY KEY,
    tenant_id UUID REFERENCES tenants(id),
    name VARCHAR(255) NOT NULL,
    provider VARCHAR(50), -- aws, azure, gcp, etc
    type VARCHAR(50), -- ec2, lambda, s3, etc
    region VARCHAR(100),
    endpoint_url TEXT,
    api_key_encrypted TEXT, -- encrypted credentials
    enabled BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ
);

CREATE TABLE infrastructure_checks (
    id UUID PRIMARY KEY,
    service_id UUID REFERENCES infrastructure_services(id),
    status VARCHAR(50), -- operational, degraded, down
    response_time INTEGER,
    status_code INTEGER,
    error_message TEXT,
    checked_at TIMESTAMPTZ
);

CREATE TABLE infrastructure_incidents (
    id UUID PRIMARY KEY,
    service_id UUID REFERENCES infrastructure_services(id),
    title VARCHAR(255),
    description TEXT,
    severity VARCHAR(50), -- critical, high, medium, low
    status VARCHAR(50), -- open, investigating, resolved
    started_at TIMESTAMPTZ,
    resolved_at TIMESTAMPTZ
);
```

**Worker necessário:**
```go
// Periodic health checks
// Multi-region monitoring
// Incident detection
// Status aggregation
```

---

### 7. **Analytics e Agregações** 📊
**Status:** ❌ Não implementado | **Prioridade:** MÉDIA

**O que precisa:**
```go
// Endpoints de analytics
GET /api/v1/analytics/dashboard
GET /api/v1/analytics/latency-distribution
GET /api/v1/analytics/failure-heatmap
GET /api/v1/analytics/retry-impact
GET /api/v1/analytics/sparkline?metric=events&hours=24

// Materialized views para performance
CREATE MATERIALIZED VIEW event_stats_hourly AS
SELECT 
    DATE_TRUNC('hour', created_at) as hour,
    endpoint_id,
    COUNT(*) as total,
    COUNT(*) FILTER (WHERE status = 'success') as success,
    AVG(response_time) as avg_latency,
    PERCENTILE_CONT(0.95) WITHIN GROUP (ORDER BY response_time) as p95_latency
FROM deliveries
GROUP BY hour, endpoint_id;
```

**Por que é importante:**
- Frontend precisa de dados agregados
- Performance de queries

---

### 8. **Log Aggregation e Search** 🔍
**Status:** ❌ Não implementado | **Prioridade:** MÉDIA

**O que precisa:**
```sql
CREATE TABLE logs (
    id UUID PRIMARY KEY,
    tenant_id UUID REFERENCES tenants(id),
    level VARCHAR(20), -- debug, info, warn, error
    message TEXT,
    metadata JSONB,
    trace_id UUID,
    span_id UUID,
    service_name VARCHAR(100),
    created_at TIMESTAMPTZ
);

CREATE INDEX idx_logs_tenant_created ON logs(tenant_id, created_at DESC);
CREATE INDEX idx_logs_level ON logs(level);
CREATE INDEX idx_logs_trace_id ON logs(trace_id);
-- Full-text search index
CREATE INDEX idx_logs_message_fts ON logs USING gin(to_tsvector('english', message));
```

**Endpoints:**
```go
GET /api/v1/logs?query=error&level=error&from=2024-01-01&to=2024-01-02
GET /api/v1/logs/trace/:trace_id
```

---

### 9. **Distributed Tracing** 🔗
**Status:** ❌ Não implementado | **Prioridade:** MÉDIA

**O que precisa:**
```sql
CREATE TABLE traces (
    id UUID PRIMARY KEY,
    trace_id UUID NOT NULL,
    span_id UUID NOT NULL,
    parent_span_id UUID,
    service_name VARCHAR(100),
    operation_name VARCHAR(255),
    start_time TIMESTAMPTZ,
    duration INTEGER, -- microseconds
    tags JSONB,
    logs JSONB,
    created_at TIMESTAMPTZ
);

CREATE INDEX idx_traces_trace_id ON traces(trace_id);
CREATE INDEX idx_traces_service ON traces(service_name, start_time DESC);
```

**Integração:**
- OpenTelemetry já está configurado
- Precisamos exportar para nosso próprio storage
- Visualização de traces

---

### 10. **SLO/SLI Tracking** 📈
**Status:** ❌ Não implementado | **Prioridade:** MÉDIA

**O que precisa:**
```sql
CREATE TABLE slos (
    id UUID PRIMARY KEY,
    tenant_id UUID REFERENCES tenants(id),
    name VARCHAR(255),
    target_service_id UUID, -- endpoint, monitor, or infrastructure service
    target_type VARCHAR(50), -- endpoint, monitor, infrastructure
    metric_type VARCHAR(50), -- availability, latency, error_rate
    target_value DECIMAL, -- 99.9 for 99.9% uptime
    window_hours INTEGER DEFAULT 30, -- 30 days
    created_at TIMESTAMPTZ
);

CREATE TABLE sli_measurements (
    id UUID PRIMARY KEY,
    slo_id UUID REFERENCES slos(id),
    measured_value DECIMAL,
    measured_at TIMESTAMPTZ,
    window_start TIMESTAMPTZ,
    window_end TIMESTAMPTZ
);
```

**Worker:**
- Calcula SLIs periodicamente
- Compara com SLOs
- Gera alertas quando SLO está em risco

---

### 11. **API Rate Limiting** 🚦
**Status:** ❌ Não implementado | **Prioridade:** MÉDIA

**O que precisa:**
```go
// Redis-based rate limiting
// Per tenant, per endpoint
// Configurable limits
// Middleware para API
```

**Config:**
```go
type RateLimitConfig struct {
    RequestsPerMinute int
    RequestsPerHour int
    RequestsPerDay int
    BurstSize int
}
```

---

### 12. **File Upload e Storage** 📁
**Status:** ❌ Não implementado | **Prioridade:** BAIXA

**O que precisa:**
- Avatar upload
- Export files (PDF, CSV)
- S3/MinIO integration
- Signed URLs

---

### 13. **Background Jobs e Queue** 🔄
**Status:** ⚠️ Básico | **Prioridade:** ALTA

**O que precisa:**
```go
// Redis-based job queue
// Job types:
// - Webhook delivery
// - Health checks
// - Alert evaluation
// - Analytics aggregation
// - SLO calculation
// - Log retention
```

**Estrutura:**
```go
type Job struct {
    ID string
    Type string
    Payload []byte
    Retries int
    MaxRetries int
    ScheduledAt time.Time
}
```

---

### 14. **Caching Strategy** 💾
**Status:** ❌ Não implementado | **Prioridade:** MÉDIA

**O que precisa:**
- Redis cache
- Cache dashboard data
- Cache analytics
- Cache user sessions
- TTL management

---

### 15. **Encryption e Secrets Management** 🔒
**Status:** ❌ Não implementado | **Prioridade:** ALTA

**O que precisa:**
```go
// Encrypt sensitive data:
// - API keys
// - Webhook secrets
// - Infrastructure credentials
// - User passwords (já com bcrypt)

// Use encryption keys from env
// AES-256-GCM
```

---

## 📋 Priorização de Implementação

### **Fase 1 - Fundação (2-3 semanas)**
1. ✅ Autenticação e Autorização
2. ✅ CRUD completo de todas entidades
3. ✅ Webhook Delivery Engine básico
4. ✅ Background Jobs com Redis

### **Fase 2 - Core Features (3-4 semanas)**
5. ✅ Sistema de Alertas
6. ✅ WebSocket Server
7. ✅ Infrastructure Monitoring Backend
8. ✅ Analytics e Agregações

### **Fase 3 - Observabilidade (2-3 semanas)**
9. ✅ Log Aggregation
10. ✅ Distributed Tracing storage
11. ✅ SLO/SLI Tracking

### **Fase 4 - Enterprise Features (2-3 semanas)**
12. ✅ Rate Limiting
13. ✅ Encryption e Secrets
14. ✅ Caching Strategy
15. ✅ File Upload

---

## 🛠️ Stack Tecnológico Necessário

### **Já temos:**
- ✅ Go + Gin
- ✅ PostgreSQL (pgx)
- ✅ Prometheus + OpenTelemetry
- ✅ Zap logger

### **Precisa adicionar:**
- ❌ Redis (para cache, queue, rate limiting)
- ❌ JWT library (golang-jwt/jwt)
- ❌ Bcrypt (password hashing)
- ❌ WebSocket (gorilla/websocket)
- ❌ Encryption (crypto/aes)
- ❌ Job queue (asynq ou similar)

---

## 📊 Métricas de Backend

Para medir qualidade do backend:

- **Uptime:** > 99.9%
- **Latency P95:** < 100ms
- **Error Rate:** < 0.1%
- **Throughput:** > 10k req/s
- **Database Query Time:** < 50ms P95
- **Webhook Delivery Success:** > 99%

---

## 🚀 Próximos Passos Imediatos

1. **Adicionar Redis ao docker-compose**
2. **Implementar Autenticação (JWT)**
3. **Completar CRUD de Endpoints e Events**
4. **Implementar Webhook Delivery Worker**
5. **Adicionar WebSocket Server**

