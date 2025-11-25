export interface Project {
	id: string;
	name: string;
	slug: string;
	description?: string;
	endpointCount: number;
	eventCount: number;
	createdAt: string;
	updatedAt: string;
	lastActivity?: string;
	growth7d?: number;
	importance?: 'low' | 'medium' | 'high' | 'critical';
	eventTrend?: Array<{ time: string; count: number }>;
}

export async function fetchProjects(): Promise<Project[]> {
	await new Promise((resolve) => setTimeout(resolve, 600));

	const now = new Date();
	const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

	return [
		{
			id: '1',
			name: 'E-commerce Platform',
			slug: 'ecommerce-platform',
			description: 'Main e-commerce webhook integrations',
			endpointCount: 12,
			eventCount: 45230,
			createdAt: '2024-01-15T10:00:00Z',
			updatedAt: '2024-06-20T14:30:00Z',
			lastActivity: new Date(now.getTime() - 5 * 60 * 1000).toISOString(),
			growth7d: 12.5,
			importance: 'critical',
			eventTrend: Array.from({ length: 7 }, (_, i) => {
				const date = new Date(sevenDaysAgo.getTime() + i * 24 * 60 * 60 * 1000);
				return {
					time: date.toISOString(),
					count: Math.floor(Math.random() * 1000) + 5000
				};
			})
		},
		{
			id: '2',
			name: 'Payment Gateway',
			slug: 'payment-gateway',
			description: 'Payment processing webhooks',
			endpointCount: 8,
			eventCount: 28940,
			createdAt: '2024-02-20T09:15:00Z',
			updatedAt: '2024-06-20T15:45:00Z',
			lastActivity: new Date(now.getTime() - 15 * 60 * 1000).toISOString(),
			growth7d: 8.3,
			importance: 'high',
			eventTrend: Array.from({ length: 7 }, (_, i) => {
				const date = new Date(sevenDaysAgo.getTime() + i * 24 * 60 * 60 * 1000);
				return {
					time: date.toISOString(),
					count: Math.floor(Math.random() * 800) + 3000
				};
			})
		},
		{
			id: '3',
			name: 'Analytics Service',
			slug: 'analytics-service',
			description: 'Event tracking and analytics',
			endpointCount: 4,
			eventCount: 15670,
			createdAt: '2024-03-10T11:30:00Z',
			updatedAt: '2024-06-20T12:20:00Z',
			lastActivity: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(),
			growth7d: -2.1,
			importance: 'medium',
			eventTrend: Array.from({ length: 7 }, (_, i) => {
				const date = new Date(sevenDaysAgo.getTime() + i * 24 * 60 * 60 * 1000);
				return {
					time: date.toISOString(),
					count: Math.floor(Math.random() * 500) + 2000
				};
			})
		},
	];
}

export async function fetchProject(id: string): Promise<Project> {
	await new Promise((resolve) => setTimeout(resolve, 400));

	const projects = await fetchProjects();
	const project = projects.find((p) => p.id === id);

	if (!project) {
		throw new Error('Project not found');
	}

	return project;
}

export async function createProject(name: string, slug: string, description?: string): Promise<Project> {
	await new Promise((resolve) => setTimeout(resolve, 800));

	const now = new Date();
	const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

	return {
		id: Math.random().toString(36).substring(7),
		name,
		slug,
		description,
		endpointCount: 0,
		eventCount: 0,
		createdAt: new Date().toISOString(),
		updatedAt: new Date().toISOString(),
		lastActivity: new Date().toISOString(),
		growth7d: 0,
		importance: 'low',
		eventTrend: Array.from({ length: 7 }, (_, i) => {
			const date = new Date(sevenDaysAgo.getTime() + i * 24 * 60 * 60 * 1000);
			return {
				time: date.toISOString(),
				count: 0
			};
		})
	};
}
