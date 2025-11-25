export interface Anomaly {
	id: string;
	eventId: string;
	type: 'latency_spike' | 'error_rate' | 'unusual_pattern' | 'resource_exhaustion';
	severity: 'low' | 'medium' | 'high' | 'critical';
	detectedAt: string;
	description: string;
	metric: string;
	value: number;
	expected: number;
	deviation: number;
}

export async function fetchAnomalies(limit: number = 10): Promise<Anomaly[]> {
	await new Promise(resolve => setTimeout(resolve, 300));
	
	return [
		{
			id: '1',
			eventId: 'evt_123',
			type: 'latency_spike',
			severity: 'high',
			detectedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
			description: 'Response time 3.2x higher than baseline',
			metric: 'response_time',
			value: 1456,
			expected: 450,
			deviation: 223.5
		},
		{
			id: '2',
			eventId: 'evt_456',
			type: 'error_rate',
			severity: 'medium',
			detectedAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
			description: 'Error rate increased by 15% in last hour',
			metric: 'error_rate',
			value: 8.5,
			expected: 2.1,
			deviation: 304.7
		}
	].slice(0, limit);
}

export async function detectAnomaly(eventId: string): Promise<Anomaly | null> {
	await new Promise(resolve => setTimeout(resolve, 200));
	
	// Mock: 20% chance of anomaly
	if (Math.random() > 0.8) {
		return {
			id: 'new',
			eventId,
			type: 'latency_spike',
			severity: 'medium',
			detectedAt: new Date().toISOString(),
			description: 'Unusual latency pattern detected',
			metric: 'response_time',
			value: 890,
			expected: 350,
			deviation: 154.3
		};
	}
	
	return null;
}

