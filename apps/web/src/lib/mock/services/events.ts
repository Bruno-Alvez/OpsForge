export interface WebhookEvent {
	id: string;
	eventType: string;
	endpointId: string;
	endpointUrl: string;
	payload: Record<string, unknown>;
	status: 'delivered' | 'failed' | 'pending' | 'retrying';
	statusCode?: number;
	attempts: number;
	createdAt: string;
	deliveredAt?: string;
	deliveries: Array<{
		id: string;
		status: string;
		statusCode?: number;
		attempt: number;
		createdAt: string;
		response?: string;
	}>;
}

export async function fetchEvents(projectId: string, limit: number = 50): Promise<WebhookEvent[]> {
	await new Promise((resolve) => setTimeout(resolve, 600));

	return Array.from({ length: limit }, (_, i) => {
		const date = new Date();
		date.setMinutes(date.getMinutes() - i * 2);
		const status = ['delivered', 'failed', 'pending', 'retrying'][Math.floor(Math.random() * 4)] as WebhookEvent['status'];
		const attempts = status === 'delivered' ? 1 : Math.floor(Math.random() * 5) + 1;

		return {
			id: `event-${i + 1}`,
			eventType: ['order.created', 'payment.completed', 'refund.processed', 'user.updated'][Math.floor(Math.random() * 4)],
			endpointId: String(Math.floor(Math.random() * 3) + 1),
			endpointUrl: `https://api.example.com/webhooks/${['orders', 'payments', 'refunds'][Math.floor(Math.random() * 3)]}`,
			payload: {
				id: `payload-${i + 1}`,
				timestamp: date.toISOString(),
				data: { key: `value-${i + 1}` },
			},
			status,
			statusCode: status === 'delivered' ? 200 : status === 'failed' ? 500 : undefined,
			attempts,
			createdAt: date.toISOString(),
			deliveredAt: status === 'delivered' ? new Date(date.getTime() + 100).toISOString() : undefined,
			deliveries: Array.from({ length: attempts }, (_, j) => ({
				id: `delivery-${i}-${j}`,
				status: j === attempts - 1 ? status : 'failed',
				statusCode: j === attempts - 1 ? (status === 'delivered' ? 200 : 500) : 500,
				attempt: j + 1,
				createdAt: new Date(date.getTime() + j * 1000).toISOString(),
				response: j === attempts - 1 && status === 'delivered' ? 'OK' : 'Internal Server Error',
			})),
		};
	});
}

export async function fetchEvent(projectId: string, eventId: string): Promise<WebhookEvent> {
	await new Promise((resolve) => setTimeout(resolve, 400));

	const events = await fetchEvents(projectId, 1);
	const event = events[0];

	if (!event) {
		throw new Error('Event not found');
	}

	return {
		...event,
		id: eventId,
	};
}

export async function replayEvent(projectId: string, eventId: string): Promise<void> {
	await new Promise((resolve) => setTimeout(resolve, 1000));
}

