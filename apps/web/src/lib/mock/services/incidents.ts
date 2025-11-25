export interface Incident {
	id: string;
	title: string;
	severity: 'low' | 'medium' | 'high' | 'critical';
	status: 'resolved' | 'investigating' | 'monitoring';
	startedAt: string;
	resolvedAt?: string;
	affectedServices: string[];
	description: string;
	rootCause?: string;
	impact: {
		users: number;
		services: number;
		revenue?: number;
	};
}

export interface IncidentTimeline {
	incidentId: string;
	events: Array<{
		timestamp: string;
		type: 'detected' | 'acknowledged' | 'investigating' | 'mitigated' | 'resolved';
		message: string;
		author?: string;
	}>;
}

export async function fetchRecentIncidents(limit: number = 5): Promise<Incident[]> {
	await new Promise(resolve => setTimeout(resolve, 300));
	
	return [
		{
			id: '1',
			title: 'Database connection pool exhaustion',
			severity: 'high',
			status: 'resolved',
			startedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
			resolvedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
			affectedServices: ['PostgreSQL Database', 'Production API'],
			description: 'Connection pool reached maximum capacity, causing timeouts',
			rootCause: 'Unclosed database connections in worker processes',
			impact: {
				users: 1250,
				services: 2,
				revenue: 4500
			}
		},
		{
			id: '2',
			title: 'CDN cache miss spike',
			severity: 'medium',
			status: 'monitoring',
			startedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
			affectedServices: ['CDN Distribution'],
			description: 'Unusual increase in cache misses, investigating origin performance',
			impact: {
				users: 320,
				services: 1
			}
		}
	].slice(0, limit);
}

export async function fetchIncidentTimeline(incidentId: string): Promise<IncidentTimeline> {
	await new Promise(resolve => setTimeout(resolve, 200));
	
	return {
		incidentId,
		events: [
			{
				timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
				type: 'detected',
				message: 'Anomaly detected in database connection metrics',
				author: 'System'
			},
			{
				timestamp: new Date(Date.now() - 115 * 60 * 1000).toISOString(),
				type: 'acknowledged',
				message: 'Incident acknowledged by on-call engineer',
				author: 'John Doe'
			},
			{
				timestamp: new Date(Date.now() - 110 * 60 * 1000).toISOString(),
				type: 'investigating',
				message: 'Investigating connection pool configuration',
				author: 'John Doe'
			},
			{
				timestamp: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
				type: 'mitigated',
				message: 'Applied connection pool size increase',
				author: 'John Doe'
			},
			{
				timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
				type: 'resolved',
				message: 'All services restored to normal operation',
				author: 'System'
			}
		]
	};
}

