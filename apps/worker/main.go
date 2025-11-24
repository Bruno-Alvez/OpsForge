package main

import (
	"context"
	"fmt"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/prometheus/client_golang/prometheus/promhttp"
	"go.uber.org/zap"

	"github.com/opsforge/opsforge/internal/config"
	"github.com/opsforge/opsforge/internal/database"
	"github.com/opsforge/opsforge/internal/logger"
	"github.com/opsforge/opsforge/internal/observability"
	"github.com/opsforge/opsforge/apps/worker/jobs"
)

func main() {
	ctx := context.Background()

	cfg := config.Load()

	log, err := logger.New("opsforge-worker")
	if err != nil {
		panic(fmt.Sprintf("failed to initialize logger: %v", err))
	}
	defer log.Sync()

	mp, err := observability.InitOTel(ctx, "opsforge-worker")
	if err != nil {
		log.Fatal("failed to initialize OpenTelemetry", zap.Error(err))
	}
	defer func() {
		if err := mp.Shutdown(ctx); err != nil {
			log.Error("failed to shutdown meter provider", zap.Error(err))
		}
	}()

	db, err := database.NewPool(ctx)
	if err != nil {
		log.Fatal("failed to connect to database", zap.Error(err))
	}
	defer db.Close()

	dispatcher := jobs.NewDispatcher(db, log)
	dispatcher.Start(ctx)

	metricsMux := http.NewServeMux()
	metricsMux.Handle("/metrics", promhttp.Handler())
	metricsMux.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
		w.Write([]byte(`{"status":"ok","service":"opsforge-worker"}`))
	})

	metricsPort := cfg.MetricsPort
	if metricsPort == "" {
		metricsPort = "9091"
	}
	metricsServer := &http.Server{
		Addr:    ":" + metricsPort,
		Handler: metricsMux,
	}

	go func() {
		log.Info("starting metrics server", zap.String("port", metricsPort))
		if err := metricsServer.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatal("failed to start metrics server", zap.Error(err))
		}
	}()

	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit

	log.Info("shutting down worker")

	dispatcher.Stop()

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	if err := metricsServer.Shutdown(ctx); err != nil {
		log.Fatal("metrics server forced to shutdown", zap.Error(err))
	}

	log.Info("worker exited")
}

