export interface LatencyDistribution {
	p50: number;
	p95: number;
	p99: number;
	p999: number;
	mean: number;
}

export interface FailureHeatmap {
	date: string;
	hour: number;
	count: number;
	severity: 'low' | 'medium' | 'high' | 'critical';
}

export interface EventPipeline {
	stage: 'ingest' | 'queue' | 'worker' | 'delivery';
	timestamp: string;
	duration: number;
	status: 'success' | 'error' | 'timeout';
	metadata?: Record<string, any>;
}

export interface SparklineData {
	time: string;
	value: number;
}

export interface RetryImpact {
	totalRetries: number;
	successfulRetries: number;
	failedRetries: number;
	avgRetryDelay: number;
	impactScore: number;
}

export async function fetchLatencyDistribution(): Promise<LatencyDistribution> {
	await new Promise(resolve => setTimeout(resolve, 200));
	return {
		p50: 142,
		p95: 234,
		p99: 456,
		p999: 892,
		mean: 189
	};
}

export async function fetchFailureHeatmap(days: number = 7): Promise<FailureHeatmap[]> {
	await new Promise(resolve => setTimeout(resolve, 300));
	const heatmap: FailureHeatmap[] = [];
	const now = new Date();
	
	for (let d = days; d >= 0; d--) {
		const date = new Date(now);
		date.setDate(date.getDate() - d);
		for (let h = 0; h < 24; h++) {
			const count = Math.floor(Math.random() * 50);
			if (count > 0) {
				heatmap.push({
					date: date.toISOString().split('T')[0],
					hour: h,
					count,
					severity: count > 30 ? 'critical' : count > 15 ? 'high' : count > 5 ? 'medium' : 'low'
				});
			}
		}
	}
	
	return heatmap;
}

export async function fetchEventPipeline(eventId: string): Promise<EventPipeline[]> {
	await new Promise(resolve => setTimeout(resolve, 200));
	return [
		{ stage: 'ingest', timestamp: new Date(Date.now() - 5000).toISOString(), duration: 12, status: 'success' },
		{ stage: 'queue', timestamp: new Date(Date.now() - 4800).toISOString(), duration: 8, status: 'success' },
		{ stage: 'worker', timestamp: new Date(Date.now() - 4700).toISOString(), duration: 145, status: 'success' },
		{ stage: 'delivery', timestamp: new Date(Date.now() - 4500).toISOString(), duration: 234, status: 'success' }
	];
}

export async function fetchSparklineData(metric: string, hours: number = 24): Promise<SparklineData[]> {
	await new Promise(resolve => setTimeout(resolve, 150));
	const data: SparklineData[] = [];
	const now = new Date();
	
	for (let i = hours; i >= 0; i--) {
		const time = new Date(now.getTime() - i * 60 * 60 * 1000);
		data.push({
			time: time.toISOString(),
			value: Math.floor(Math.random() * 1000) + 200
		});
	}
	
	return data;
}

export async function fetchRetryImpact(): Promise<RetryImpact> {
	await new Promise(resolve => setTimeout(resolve, 200));
	return {
		totalRetries: 1247,
		successfulRetries: 892,
		failedRetries: 355,
		avgRetryDelay: 2340,
		impactScore: 72
	};
}

