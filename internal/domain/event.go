package domain

import (
	"time"

	"github.com/google/uuid"
)

type WebhookEvent struct {
	ID         uuid.UUID              `json:"id"`
	TenantID   uuid.UUID              `json:"tenant_id"`
	EndpointID uuid.UUID              `json:"endpoint_id"`
	EventType  string                 `json:"event_type"`
	Payload    map[string]interface{} `json:"payload"`
	CreatedAt  time.Time              `json:"created_at"`
}

type Delivery struct {
	ID          uuid.UUID `json:"id"`
	TenantID    uuid.UUID `json:"tenant_id"`
	EventID     uuid.UUID `json:"event_id"`
	EndpointID  uuid.UUID `json:"endpoint_id"`
	Status      string    `json:"status"`
	StatusCode  *int      `json:"status_code,omitempty"`
	Response    *string   `json:"response,omitempty"`
	Attempts    int       `json:"attempts"`
	DeliveredAt *time.Time `json:"delivered_at,omitempty"`
	CreatedAt   time.Time  `json:"created_at"`
	UpdatedAt   time.Time  `json:"updated_at"`
}

