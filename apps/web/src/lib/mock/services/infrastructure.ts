export interface InfrastructureService {
	id: string;
	name: string;
	provider: 'AWS' | 'Azure' | 'GCP' | 'Supabase' | 'Hostinger' | 'Vercel' | 'Railway' | 'DigitalOcean' | 'Cloudflare' | 'Custom';
	type: 'API' | 'Database' | 'Storage' | 'Compute' | 'CDN' | 'DNS';
	status: 'operational' | 'degraded' | 'down' | 'maintenance';
	uptime: number;
	responseTime: number;
	cpu?: number;
	memory?: number;
	lastChecked: string;
	endpoint?: string;
	region?: string;
	dependencies?: string[];
	incidents?: Array<{
		id: string;
		severity: 'low' | 'medium' | 'high' | 'critical';
		startedAt: string;
		resolvedAt?: string;
		description: string;
	}>;
}

export interface InfrastructureMetrics {
	totalServices: number;
	operational: number;
	degraded: number;
	down: number;
	averageResponseTime: number;
	uptime: number;
}

export interface ServiceDependency {
	from: string;
	to: string;
	type: 'depends_on' | 'communicates_with';
}

export interface RegionStatus {
	region: string;
	services: number;
	operational: number;
	avgResponseTime: number;
	uptime: number;
}

export async function fetchInfrastructureServices(): Promise<InfrastructureService[]> {
	await new Promise(resolve => setTimeout(resolve, 300));
	
	return [
		{
			id: '1',
			name: 'Production API',
			provider: 'AWS',
			type: 'API',
			status: 'operational',
			uptime: 99.98,
			responseTime: 142,
			cpu: 45,
			memory: 62,
			lastChecked: new Date().toISOString(),
			endpoint: 'https://api.production.example.com',
			region: 'us-east-1',
			dependencies: ['2', '3'],
			incidents: []
		},
		{
			id: '2',
			name: 'PostgreSQL Database',
			provider: 'Supabase',
			type: 'Database',
			status: 'operational',
			uptime: 99.95,
			responseTime: 23,
			cpu: 32,
			memory: 48,
			lastChecked: new Date().toISOString(),
			endpoint: 'db.supabase.co',
			region: 'us-east-1',
			dependencies: [],
			incidents: []
		},
		{
			id: '3',
			name: 'Storage Bucket',
			provider: 'AWS',
			type: 'Storage',
			status: 'operational',
			uptime: 99.99,
			responseTime: 89,
			cpu: 12,
			memory: 18,
			lastChecked: new Date().toISOString(),
			endpoint: 's3.amazonaws.com',
			region: 'us-west-2',
			dependencies: [],
			incidents: []
		},
		{
			id: '4',
			name: 'CDN Distribution',
			provider: 'Cloudflare' as any,
			type: 'CDN',
			status: 'operational',
			uptime: 99.97,
			responseTime: 45,
			lastChecked: new Date().toISOString(),
			endpoint: 'cdn.example.com',
			dependencies: ['1'],
			incidents: []
		},
		{
			id: '5',
			name: 'Compute Instance',
			provider: 'Azure',
			type: 'Compute',
			status: 'degraded',
			uptime: 98.5,
			responseTime: 234,
			cpu: 87,
			memory: 92,
			lastChecked: new Date().toISOString(),
			endpoint: 'compute.azure.com',
			region: 'east-us',
			dependencies: ['2'],
			incidents: [{
				id: 'inc-1',
				severity: 'medium',
				startedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
				description: 'High CPU usage detected'
			}]
		},
		{
			id: '6',
			name: 'Redis Cache',
			provider: 'GCP',
			type: 'Database',
			status: 'operational',
			uptime: 99.96,
			responseTime: 12,
			cpu: 28,
			memory: 35,
			lastChecked: new Date().toISOString(),
			endpoint: 'redis.gcp.com',
			region: 'us-central1',
			dependencies: [],
			incidents: []
		},
		{
			id: '7',
			name: 'DNS Service',
			provider: 'Hostinger',
			type: 'DNS',
			status: 'down',
			uptime: 95.2,
			responseTime: 0,
			lastChecked: new Date().toISOString(),
			endpoint: 'dns.hostinger.com',
			dependencies: [],
			incidents: [{
				id: 'inc-2',
				severity: 'critical',
				startedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
				description: 'Service unavailable'
			}]
		},
		{
			id: '8',
			name: 'Webhook Gateway',
			provider: 'Vercel',
			type: 'API',
			status: 'operational',
			uptime: 99.99,
			responseTime: 67,
			cpu: 34,
			memory: 41,
			lastChecked: new Date().toISOString(),
			endpoint: 'webhooks.vercel.app',
			dependencies: ['1', '2'],
			incidents: []
		}
	];
}

export async function fetchInfrastructureMetrics(): Promise<InfrastructureMetrics> {
	await new Promise(resolve => setTimeout(resolve, 200));
	
	return {
		totalServices: 8,
		operational: 6,
		degraded: 1,
		down: 1,
		averageResponseTime: 89,
		uptime: 99.2
	};
}

export async function fetchServiceHistory(serviceId: string, hours: number = 24): Promise<Array<{ time: string; status: string; responseTime: number; cpu?: number; memory?: number }>> {
	await new Promise(resolve => setTimeout(resolve, 200));
	
	const history = [];
	const now = new Date();
	
	for (let i = hours; i >= 0; i--) {
		const time = new Date(now.getTime() - i * 60 * 60 * 1000);
		history.push({
			time: time.toISOString(),
			status: i % 20 === 0 ? 'down' : i % 10 === 0 ? 'degraded' : 'operational',
			responseTime: Math.floor(Math.random() * 200) + 50,
			cpu: Math.floor(Math.random() * 100),
			memory: Math.floor(Math.random() * 100)
		});
	}
	
	return history;
}

export async function fetchServiceDependencies(): Promise<ServiceDependency[]> {
	await new Promise(resolve => setTimeout(resolve, 200));
	
	return [
		{ from: '1', to: '2', type: 'depends_on' },
		{ from: '1', to: '3', type: 'depends_on' },
		{ from: '4', to: '1', type: 'depends_on' },
		{ from: '5', to: '2', type: 'depends_on' },
		{ from: '8', to: '1', type: 'depends_on' },
		{ from: '8', to: '2', type: 'depends_on' },
	];
}

export async function fetchRegionStatus(): Promise<RegionStatus[]> {
	await new Promise(resolve => setTimeout(resolve, 200));
	
	return [
		{ region: 'us-east-1', services: 2, operational: 2, avgResponseTime: 82, uptime: 99.96 },
		{ region: 'us-west-2', services: 1, operational: 1, avgResponseTime: 89, uptime: 99.99 },
		{ region: 'us-central1', services: 1, operational: 1, avgResponseTime: 12, uptime: 99.96 },
		{ region: 'east-us', services: 1, operational: 0, avgResponseTime: 234, uptime: 98.5 },
	];
}
