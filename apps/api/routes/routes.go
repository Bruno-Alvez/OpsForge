package routes

import (
	"github.com/gin-gonic/gin"
	"github.com/jackc/pgx/v5/pgxpool"
	"go.uber.org/zap"

	"github.com/opsforge/opsforge/apps/api/controllers"
)

func Register(router *gin.Engine, db *pgxpool.Pool, log *zap.Logger) {
	api := router.Group("/api/v1")

	healthController := controllers.NewHealthController()
	api.GET("/health", healthController.Check)

	projectController := controllers.NewProjectController(db, log)
	api.GET("/projects", projectController.List)
	api.POST("/projects", projectController.Create)
	api.GET("/projects/:id", projectController.Get)
	api.PUT("/projects/:id", projectController.Update)
	api.DELETE("/projects/:id", projectController.Delete)
}

