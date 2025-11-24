package usecases

import (
	"context"
	"time"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5/pgxpool"
	"go.uber.org/zap"

	"github.com/opsforge/opsforge/internal/domain"
	"github.com/opsforge/opsforge/apps/api/repositories"
)

type ProjectUsecase struct {
	repo *repositories.ProjectRepository
	log  *zap.Logger
}

func NewProjectUsecase(db *pgxpool.Pool, log *zap.Logger) *ProjectUsecase {
	return &ProjectUsecase{
		repo: repositories.NewProjectRepository(db),
		log:  log,
	}
}

func (u *ProjectUsecase) List(ctx context.Context) ([]*domain.Project, error) {
	return u.repo.List(ctx)
}

func (u *ProjectUsecase) Get(ctx context.Context, id uuid.UUID) (*domain.Project, error) {
	return u.repo.GetByID(ctx, id)
}

func (u *ProjectUsecase) Create(ctx context.Context, tenantID uuid.UUID, name, slug string) (*domain.Project, error) {
	project := &domain.Project{
		ID:        uuid.New(),
		TenantID:  tenantID,
		Name:      name,
		Slug:      slug,
		CreatedAt: time.Now(),
		UpdatedAt: time.Now(),
	}

	return u.repo.Create(ctx, project)
}

func (u *ProjectUsecase) Update(ctx context.Context, id uuid.UUID, name, slug string) (*domain.Project, error) {
	project, err := u.repo.GetByID(ctx, id)
	if err != nil {
		return nil, err
	}

	if name != "" {
		project.Name = name
	}
	if slug != "" {
		project.Slug = slug
	}
	project.UpdatedAt = time.Now()

	return u.repo.Update(ctx, project)
}

func (u *ProjectUsecase) Delete(ctx context.Context, id uuid.UUID) error {
	return u.repo.Delete(ctx, id)
}

