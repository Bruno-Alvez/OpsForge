package main

import (
	"context"
	"fmt"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/prometheus/client_golang/prometheus/promhttp"
	"go.uber.org/zap"

	"github.com/opsforge/opsforge/internal/config"
	"github.com/opsforge/opsforge/internal/database"
	"github.com/opsforge/opsforge/internal/logger"
	"github.com/opsforge/opsforge/internal/observability"
	"github.com/opsforge/opsforge/apps/api/routes"
)

func main() {
	ctx := context.Background()

	cfg := config.Load()
	if cfg.Environment == "production" {
		gin.SetMode(gin.ReleaseMode)
	}

	log, err := logger.New("opsforge-api")
	if err != nil {
		panic(fmt.Sprintf("failed to initialize logger: %v", err))
	}
	defer log.Sync()

	mp, err := observability.InitOTel(ctx, "opsforge-api")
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

	router := gin.New()
	router.Use(gin.Recovery())
	router.Use(observabilityMiddleware(log))

	routes.Register(router, db, log)

	router.GET("/health", healthHandler)
	router.GET("/metrics", gin.WrapH(promhttp.Handler()))

	srv := &http.Server{
		Addr:    ":" + cfg.Port,
		Handler: router,
	}

	go func() {
		log.Info("starting API server", zap.String("port", cfg.Port))
		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatal("failed to start server", zap.Error(err))
		}
	}()

	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit

	log.Info("shutting down server")

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	if err := srv.Shutdown(ctx); err != nil {
		log.Fatal("server forced to shutdown", zap.Error(err))
	}

	log.Info("server exited")
}

func healthHandler(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{
		"status": "ok",
		"service": "opsforge-api",
	})
}

func observabilityMiddleware(log *zap.Logger) gin.HandlerFunc {
	return func(c *gin.Context) {
		start := time.Now()

		c.Next()

		duration := time.Since(start).Seconds()
		status := fmt.Sprintf("%d", c.Writer.Status())
		method := c.Request.Method
		route := c.FullPath()

		observability.HTTPRequestDuration.WithLabelValues(method, route, status).Observe(duration)
		observability.HTTPRequestCount.WithLabelValues(method, route, status).Inc()
	}
}

