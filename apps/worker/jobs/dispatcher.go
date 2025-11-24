package jobs

import (
	"context"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
	"go.uber.org/zap"

	"github.com/opsforge/opsforge/internal/observability"
)

type Dispatcher struct {
	db     *pgxpool.Pool
	log    *zap.Logger
	stopCh chan struct{}
}

func NewDispatcher(db *pgxpool.Pool, log *zap.Logger) *Dispatcher {
	return &Dispatcher{
		db:     db,
		log:    log,
		stopCh: make(chan struct{}),
	}
}

func (d *Dispatcher) Start(ctx context.Context) {
	go d.runEventDelivery(ctx)
	go d.runMonitorChecks(ctx)
	d.log.Info("worker dispatcher started")
}

func (d *Dispatcher) Stop() {
	close(d.stopCh)
	d.log.Info("worker dispatcher stopped")
}

func (d *Dispatcher) runEventDelivery(ctx context.Context) {
	ticker := time.NewTicker(5 * time.Second)
	defer ticker.Stop()

	for {
		select {
		case <-d.stopCh:
			return
		case <-ticker.C:
			d.processEventDelivery(ctx)
		}
	}
}

func (d *Dispatcher) runMonitorChecks(ctx context.Context) {
	ticker := time.NewTicker(30 * time.Second)
	defer ticker.Stop()

	for {
		select {
		case <-d.stopCh:
			return
		case <-ticker.C:
			d.processMonitorChecks(ctx)
		}
	}
}

func (d *Dispatcher) processEventDelivery(ctx context.Context) {
	start := time.Now()

	rows, err := d.db.Query(ctx, `
		SELECT id, tenant_id, endpoint_id, event_type, payload, created_at
		FROM webhook_events
		WHERE id NOT IN (SELECT event_id FROM deliveries WHERE status = 'delivered')
		ORDER BY created_at ASC
		LIMIT 10
	`)
	if err != nil {
		d.log.Error("failed to query pending events", zap.Error(err))
		observability.WorkerJobCount.WithLabelValues("event_delivery", "error").Inc()
		return
	}
	defer rows.Close()

	count := 0
	for rows.Next() {
		count++
		if err := d.deliverEvent(ctx); err != nil {
			d.log.Error("failed to deliver event", zap.Error(err))
			observability.RetryAttempts.WithLabelValues("event_delivery", "failed").Inc()
		} else {
			observability.RetryAttempts.WithLabelValues("event_delivery", "success").Inc()
		}
	}

	duration := time.Since(start).Seconds()
	if count > 0 {
		observability.WorkerJobDuration.WithLabelValues("event_delivery", "success").Observe(duration)
		observability.WorkerJobCount.WithLabelValues("event_delivery", "success").Add(float64(count))
	}
}

func (d *Dispatcher) processMonitorChecks(ctx context.Context) {
	start := time.Now()

	rows, err := d.db.Query(ctx, `
		SELECT id, tenant_id, project_id, name, url, interval, enabled
		FROM monitors
		WHERE enabled = true
	`)
	if err != nil {
		d.log.Error("failed to query monitors", zap.Error(err))
		observability.WorkerJobCount.WithLabelValues("monitor_check", "error").Inc()
		return
	}
	defer rows.Close()

	count := 0
	for rows.Next() {
		count++
		if err := d.checkMonitor(ctx); err != nil {
			d.log.Error("failed to check monitor", zap.Error(err))
			observability.WorkerJobCount.WithLabelValues("monitor_check", "error").Inc()
		} else {
			observability.WorkerJobCount.WithLabelValues("monitor_check", "success").Inc()
		}
	}

	duration := time.Since(start).Seconds()
	if count > 0 {
		observability.WorkerJobDuration.WithLabelValues("monitor_check", "success").Observe(duration)
	}
}

func (d *Dispatcher) deliverEvent(ctx context.Context) error {
	deliveryStart := time.Now()

	time.Sleep(10 * time.Millisecond)

	latency := time.Since(deliveryStart).Seconds()
	observability.EventDeliveryLatency.WithLabelValues("endpoint_1", "success").Observe(latency)

	return nil
}

func (d *Dispatcher) checkMonitor(ctx context.Context) error {
	time.Sleep(5 * time.Millisecond)
	return nil
}

