export interface Endpoint {
	id: string;
	url: string;
	method: string;
	headers?: Record<string, string>;
	status: 'active' | 'inactive' | 'error';
	successRate: number;
	totalRequests: number;
	lastDelivery?: string;
	createdAt: string;
}

export async function fetchEndpoints(projectId: string): Promise<Endpoint[]> {
	await new Promise((resolve) => setTimeout(resolve, 500));

	return [
		{
			id: '1',
			url: 'https://api.example.com/webhooks/orders',
			method: 'POST',
			headers: { 'X-API-Key': '***' },
			status: 'active',
			successRate: 99.2,
			totalRequests: 12450,
			lastDelivery: new Date(Date.now() - 2 * 60000).toISOString(),
			createdAt: '2024-01-15T10:00:00Z',
		},
		{
			id: '2',
			url: 'https://api.example.com/webhooks/payments',
			method: 'POST',
			status: 'active',
			successRate: 98.5,
			totalRequests: 8920,
			lastDelivery: new Date(Date.now() - 5 * 60000).toISOString(),
			createdAt: '2024-01-16T09:00:00Z',
		},
		{
			id: '3',
			url: 'https://api.example.com/webhooks/refunds',
			method: 'POST',
			status: 'error',
			successRate: 45.2,
			totalRequests: 2340,
			lastDelivery: new Date(Date.now() - 30 * 60000).toISOString(),
			createdAt: '2024-02-01T14:00:00Z',
		},
	];
}

export async function createEndpoint(
	projectId: string,
	url: string,
	method: string = 'POST',
	headers?: Record<string, string>
): Promise<Endpoint> {
	await new Promise((resolve) => setTimeout(resolve, 700));

	return {
		id: Math.random().toString(36).substring(7),
		url,
		method,
		headers,
		status: 'active',
		successRate: 100,
		totalRequests: 0,
		createdAt: new Date().toISOString(),
	};
}

