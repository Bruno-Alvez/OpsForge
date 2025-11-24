package controllers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
	"github.com/jackc/pgx/v5/pgxpool"
	"go.uber.org/zap"

	"github.com/opsforge/opsforge/apps/api/usecases"
)

type ProjectController struct {
	usecase *usecases.ProjectUsecase
	log     *zap.Logger
}

func NewProjectController(db *pgxpool.Pool, log *zap.Logger) *ProjectController {
	return &ProjectController{
		usecase: usecases.NewProjectUsecase(db, log),
		log:     log,
	}
}

func (c *ProjectController) List(ctx *gin.Context) {
	projects, err := c.usecase.List(ctx)
	if err != nil {
		c.log.Error("failed to list projects", zap.Error(err))
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "internal server error"})
		return
	}

	ctx.JSON(http.StatusOK, projects)
}

func (c *ProjectController) Get(ctx *gin.Context) {
	id, err := uuid.Parse(ctx.Param("id"))
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": "invalid project id"})
		return
	}

	project, err := c.usecase.Get(ctx, id)
	if err != nil {
		c.log.Error("failed to get project", zap.Error(err))
		ctx.JSON(http.StatusNotFound, gin.H{"error": "project not found"})
		return
	}

	ctx.JSON(http.StatusOK, project)
}

func (c *ProjectController) Create(ctx *gin.Context) {
	var req struct {
		Name     string    `json:"name" binding:"required"`
		Slug     string    `json:"slug" binding:"required"`
		TenantID uuid.UUID `json:"tenant_id" binding:"required"`
	}

	if err := ctx.ShouldBindJSON(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	project, err := c.usecase.Create(ctx, req.TenantID, req.Name, req.Slug)
	if err != nil {
		c.log.Error("failed to create project", zap.Error(err))
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "failed to create project"})
		return
	}

	ctx.JSON(http.StatusCreated, project)
}

func (c *ProjectController) Update(ctx *gin.Context) {
	id, err := uuid.Parse(ctx.Param("id"))
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": "invalid project id"})
		return
	}

	var req struct {
		Name string `json:"name"`
		Slug string `json:"slug"`
	}

	if err := ctx.ShouldBindJSON(&req); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	project, err := c.usecase.Update(ctx, id, req.Name, req.Slug)
	if err != nil {
		c.log.Error("failed to update project", zap.Error(err))
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "failed to update project"})
		return
	}

	ctx.JSON(http.StatusOK, project)
}

func (c *ProjectController) Delete(ctx *gin.Context) {
	id, err := uuid.Parse(ctx.Param("id"))
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": "invalid project id"})
		return
	}

	if err := c.usecase.Delete(ctx, id); err != nil {
		c.log.Error("failed to delete project", zap.Error(err))
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "failed to delete project"})
		return
	}

	ctx.Status(http.StatusNoContent)
}

