export interface DashboardStats {
	totalEvents24h: number;
	deliverySuccessRate: number;
	activeEndpoints: number;
	apiHealthScore: number;
	eventThroughput: Array<{ time: string; count: number }>;
	recentEvents: Array<{
		id: string;
		eventType: string;
		endpoint: string;
		status: string;
		timestamp: string;
	}>;
}

export async function fetchDashboard(): Promise<DashboardStats> {
	await new Promise((resolve) => setTimeout(resolve, 500));

	const hours = Array.from({ length: 24 }, (_, i) => {
		const date = new Date();
		date.setHours(date.getHours() - (23 - i));
		return {
			time: date.toISOString(),
			count: Math.floor(Math.random() * 1000) + 200,
		};
	});

	const recentEvents = Array.from({ length: 10 }, (_, i) => {
		const date = new Date();
		date.setMinutes(date.getMinutes() - i * 5);
		return {
			id: `event-${i + 1}`,
			eventType: ['webhook.delivered', 'webhook.failed', 'webhook.retry'][Math.floor(Math.random() * 3)],
			endpoint: `https://api.example.com/webhook-${i + 1}`,
			status: ['success', 'failed', 'pending'][Math.floor(Math.random() * 3)],
			timestamp: date.toISOString(),
		};
	});

	return {
		totalEvents24h: 12450,
		deliverySuccessRate: 98.5,
		activeEndpoints: 24,
		apiHealthScore: 99.2,
		eventThroughput: hours,
		recentEvents,
	};
}

