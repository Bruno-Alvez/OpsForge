export interface LatencyBreakdown {
	dns: number;
	connect: number;
	tls: number;
	transfer: number;
	server: number;
	total: number;
}

export interface LatencyEvolution {
	time: string;
	p50: number;
	p95: number;
	p99: number;
}

export interface RequestTimeline {
	stage: string;
	startTime: number;
	duration: number;
	status: 'success' | 'error' | 'timeout';
}

export async function fetchLatencyBreakdown(endpointId: string): Promise<LatencyBreakdown> {
	await new Promise(resolve => setTimeout(resolve, 200));
	return {
		dns: 12,
		connect: 45,
		tls: 78,
		transfer: 234,
		server: 145,
		total: 514
	};
}

export async function fetchLatencyEvolution(endpointId: string, hours: number = 24): Promise<LatencyEvolution[]> {
	await new Promise(resolve => setTimeout(resolve, 250));
	const data: LatencyEvolution[] = [];
	const now = new Date();
	
	for (let i = hours; i >= 0; i--) {
		const time = new Date(now.getTime() - i * 60 * 60 * 1000);
		data.push({
			time: time.toISOString(),
			p50: Math.floor(Math.random() * 100) + 100,
			p95: Math.floor(Math.random() * 200) + 200,
			p99: Math.floor(Math.random() * 300) + 400
		});
	}
	
	return data;
}

export async function fetchRequestTimeline(eventId: string): Promise<RequestTimeline[]> {
	await new Promise(resolve => setTimeout(resolve, 200));
	return [
		{ stage: 'DNS Lookup', startTime: 0, duration: 12, status: 'success' },
		{ stage: 'TCP Connect', startTime: 12, duration: 45, status: 'success' },
		{ stage: 'TLS Handshake', startTime: 57, duration: 78, status: 'success' },
		{ stage: 'Request Transfer', startTime: 135, duration: 234, status: 'success' },
		{ stage: 'Server Processing', startTime: 369, duration: 145, status: 'success' },
		{ stage: 'Response Transfer', startTime: 514, duration: 189, status: 'success' }
	];
}

