'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { AnimatedAreaChart } from '@/components/charts/area-chart';
import { AnimatedBarChart } from '@/components/charts/bar-chart';
import { AnimatedPieChart } from '@/components/charts/pie-chart';
import { LatencyDistributionChart } from '@/components/charts/latency-distribution';
import { FailureHeatmap } from '@/components/charts/heatmap';
import { MetricCardEnhanced } from '@/components/ui/metric-card-enhanced';
import { 
	fetchLatencyDistribution, 
	fetchFailureHeatmap, 
	fetchSparklineData, 
	fetchRetryImpact 
} from '@/lib/mock/services/analytics';
import { TrendingUp, TrendingDown, Activity, AlertTriangle, Clock, Zap } from 'lucide-react';

const CINEMATIC_EASE = [0.16, 1, 0.3, 1];

export default function AnalyticsPage() {
	const [latencyDist, setLatencyDist] = useState<any>(null);
	const [heatmap, setHeatmap] = useState<any[]>([]);
	const [retryImpact, setRetryImpact] = useState<any>(null);
	const [sparklines, setSparklines] = useState<Record<string, any[]>>({});
	const [timeRange, setTimeRange] = useState('7d');
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		async function load() {
			setLoading(true);
			const [
				latencyData,
				heatmapData,
				retryData,
				eventsSparkline,
				latencySparkline,
				errorSparkline,
				throughputSparkline
			] = await Promise.all([
				fetchLatencyDistribution(),
				fetchFailureHeatmap(7),
				fetchRetryImpact(),
				fetchSparklineData('events', 168),
				fetchSparklineData('latency', 168),
				fetchSparklineData('errors', 168),
				fetchSparklineData('throughput', 168)
			]);
			
			setLatencyDist(latencyData);
			setHeatmap(heatmapData);
			setRetryImpact(retryData);
			setSparklines({
				events: eventsSparkline,
				latency: latencySparkline,
				errors: errorSparkline,
				throughput: throughputSparkline
			});
			setLoading(false);
		}
		load();
	}, [timeRange]);

	if (loading || !latencyDist || !retryImpact) {
		return (
			<div className="flex h-full items-center justify-center">
				<div className="text-muted-foreground">Loading analytics...</div>
			</div>
		);
	}

	const eventThroughput = [
		{ name: '00:00', value: 1200 },
		{ name: '04:00', value: 800 },
		{ name: '08:00', value: 2500 },
		{ name: '12:00', value: 3200 },
		{ name: '16:00', value: 2800 },
		{ name: '20:00', value: 1900 },
	];

	const errorDistribution = [
		{ name: 'Timeout', value: 45, color: '#FF4444' },
		{ name: '5xx', value: 30, color: '#FF8800' },
		{ name: '4xx', value: 15, color: '#FFD700' },
		{ name: 'Network', value: 10, color: '#FF6B6B' },
	];

	const endpointPerformance = [
		{ name: '/api/users', success: 98.5, latency: 142, errors: 15 },
		{ name: '/api/orders', success: 99.2, latency: 89, errors: 8 },
		{ name: '/api/payments', success: 97.8, latency: 234, errors: 22 },
		{ name: '/api/notifications', success: 99.5, latency: 67, errors: 5 },
	];

	return (
		<div className="space-y-6">
			<motion.div
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, ease: CINEMATIC_EASE }}
				className="flex items-center justify-between"
			>
				<div>
					<h1 className="text-4xl font-bold tracking-tight">Analytics</h1>
					<p className="text-muted-foreground text-lg mt-1">Deep insights into your infrastructure performance</p>
				</div>
				<div className="flex items-center gap-2">
					<Select value={timeRange} onValueChange={setTimeRange}>
						<SelectTrigger className="w-[180px]">
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="24h">Last 24 hours</SelectItem>
							<SelectItem value="7d">Last 7 days</SelectItem>
							<SelectItem value="30d">Last 30 days</SelectItem>
							<SelectItem value="90d">Last 90 days</SelectItem>
						</SelectContent>
					</Select>
					<Button variant="outline" size="icon">
						<Zap className="h-4 w-4" />
					</Button>
				</div>
			</motion.div>

			{/* Key Metrics */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.1, ease: CINEMATIC_EASE }}
				className="grid gap-4 md:grid-cols-4"
			>
				<MetricCardEnhanced
					title="Total Events"
					value="2.4M"
					change={{ value: 12.5, type: 'increase' }}
					description="Last 7 days"
					sparklineData={sparklines.events}
					sparklineColor="#00D9FF"
				/>
				<MetricCardEnhanced
					title="Avg Latency"
					value="142ms"
					change={{ value: -8.2, type: 'increase' }}
					description="P95: 234ms"
					sparklineData={sparklines.latency}
					sparklineColor="#00FF88"
				/>
				<MetricCardEnhanced
					title="Error Rate"
					value="0.8%"
					change={{ value: -0.3, type: 'increase' }}
					description="1,920 errors"
					sparklineData={sparklines.errors}
					sparklineColor="#FF4444"
				/>
				<MetricCardEnhanced
					title="Throughput"
					value="2.8k/min"
					change={{ value: 15.3, type: 'increase' }}
					description="Peak: 3.2k/min"
					sparklineData={sparklines.throughput}
					sparklineColor="#8B5CF6"
				/>
			</motion.div>

			{/* Charts Section */}
			<Tabs defaultValue="overview" className="space-y-6">
				<TabsList>
					<TabsTrigger value="overview">Overview</TabsTrigger>
					<TabsTrigger value="latency">Latency</TabsTrigger>
					<TabsTrigger value="errors">Errors</TabsTrigger>
					<TabsTrigger value="endpoints">Endpoints</TabsTrigger>
				</TabsList>

				<TabsContent value="overview" className="space-y-6">
					<div className="grid gap-6 md:grid-cols-2">
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: 0.2 }}
						>
							<Card>
								<CardHeader>
									<CardTitle>Event Throughput</CardTitle>
									<CardDescription>Events per hour over time</CardDescription>
								</CardHeader>
								<CardContent>
									<AnimatedAreaChart data={eventThroughput} />
								</CardContent>
							</Card>
						</motion.div>
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: 0.3 }}
						>
							<Card>
								<CardHeader>
									<CardTitle>Error Distribution</CardTitle>
									<CardDescription>Breakdown by error type</CardDescription>
								</CardHeader>
								<CardContent>
									<AnimatedPieChart data={errorDistribution} />
								</CardContent>
							</Card>
						</motion.div>
					</div>
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: 0.4 }}
					>
						<Card>
							<CardHeader>
								<CardTitle>Failure Heatmap</CardTitle>
								<CardDescription>Failure patterns over time</CardDescription>
							</CardHeader>
							<CardContent>
								<FailureHeatmap data={heatmap} />
							</CardContent>
						</Card>
					</motion.div>
				</TabsContent>

				<TabsContent value="latency" className="space-y-6">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
					>
						<Card>
							<CardHeader>
								<CardTitle>Latency Distribution</CardTitle>
								<CardDescription>P50, P95, P99 percentiles</CardDescription>
							</CardHeader>
							<CardContent>
								<LatencyDistributionChart data={latencyDist} />
							</CardContent>
						</Card>
					</motion.div>
				</TabsContent>

				<TabsContent value="errors" className="space-y-6">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
					>
						<Card>
							<CardHeader>
								<CardTitle>Error Trends</CardTitle>
								<CardDescription>Error rate over time</CardDescription>
							</CardHeader>
							<CardContent>
								<AnimatedBarChart 
									data={errorDistribution.map(e => ({ name: e.name, value: e.value }))}
									dataKeys={['value']}
								/>
							</CardContent>
						</Card>
					</motion.div>
				</TabsContent>

				<TabsContent value="endpoints" className="space-y-6">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
					>
						<Card>
							<CardHeader>
								<CardTitle>Endpoint Performance</CardTitle>
								<CardDescription>Top endpoints by metrics</CardDescription>
							</CardHeader>
							<CardContent>
								<div className="space-y-4">
									{endpointPerformance.map((endpoint, index) => (
										<motion.div
											key={endpoint.name}
											initial={{ opacity: 0, x: -20 }}
											animate={{ opacity: 1, x: 0 }}
											transition={{ duration: 0.3, delay: index * 0.1 }}
											className="flex items-center justify-between p-4 rounded-lg border border-border/50 glass-light"
										>
											<div className="flex-1">
												<p className="font-medium font-mono text-sm">{endpoint.name}</p>
												<div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
													<span className="flex items-center gap-1">
														<Activity className="h-3 w-3" />
														{endpoint.success}% success
													</span>
													<span className="flex items-center gap-1">
														<Clock className="h-3 w-3" />
														{endpoint.latency}ms
													</span>
													<span className="flex items-center gap-1">
														<AlertTriangle className="h-3 w-3" />
														{endpoint.errors} errors
													</span>
												</div>
											</div>
										</motion.div>
									))}
								</div>
							</CardContent>
						</Card>
					</motion.div>
				</TabsContent>
			</Tabs>
		</div>
	);
}

