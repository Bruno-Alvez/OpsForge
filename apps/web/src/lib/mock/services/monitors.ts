export interface Monitor {
	id: string;
	name: string;
	url: string;
	interval: number;
	enabled: boolean;
	status: 'up' | 'down' | 'degraded';
	uptime: number;
	responseTime: number;
	lastCheck?: string;
	createdAt: string;
	metrics: Array<{ time: string; responseTime: number; status: string }>;
}

export async function fetchMonitors(projectId: string): Promise<Monitor[]> {
	await new Promise((resolve) => setTimeout(resolve, 500));

	const now = new Date();
	const metrics = Array.from({ length: 24 }, (_, i) => {
		const date = new Date(now);
		date.setHours(date.getHours() - (23 - i));
		return {
			time: date.toISOString(),
			responseTime: Math.floor(Math.random() * 200) + 50,
			status: Math.random() > 0.1 ? 'up' : 'down',
		};
	});

	return [
		{
			id: '1',
			name: 'API Health Check',
			url: 'https://api.example.com/health',
			interval: 60,
			enabled: true,
			status: 'up',
			uptime: 99.8,
			responseTime: 120,
			lastCheck: new Date(Date.now() - 30 * 1000).toISOString(),
			createdAt: '2024-01-15T10:00:00Z',
			metrics,
		},
		{
			id: '2',
			name: 'Payment Service',
			url: 'https://payments.example.com/health',
			interval: 120,
			enabled: true,
			status: 'up',
			uptime: 99.5,
			responseTime: 95,
			lastCheck: new Date(Date.now() - 60 * 1000).toISOString(),
			createdAt: '2024-02-01T09:00:00Z',
			metrics,
		},
		{
			id: '3',
			name: 'Database Connection',
			url: 'https://db.example.com/ping',
			interval: 300,
			enabled: true,
			status: 'degraded',
			uptime: 97.2,
			responseTime: 450,
			lastCheck: new Date(Date.now() - 120 * 1000).toISOString(),
			createdAt: '2024-03-10T11:00:00Z',
			metrics,
		},
	];
}

export async function createMonitor(
	projectId: string,
	name: string,
	url: string,
	interval: number = 60
): Promise<Monitor> {
	await new Promise((resolve) => setTimeout(resolve, 700));

	return {
		id: Math.random().toString(36).substring(7),
		name,
		url,
		interval,
		enabled: true,
		status: 'up',
		uptime: 100,
		responseTime: 0,
		createdAt: new Date().toISOString(),
		metrics: [],
	};
}

