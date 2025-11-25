'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MetricCardEnhanced } from '@/components/ui/metric-card-enhanced';
import { AnimatedAreaChart } from '@/components/charts/area-chart';
import { AnimatedPieChart } from '@/components/charts/pie-chart';
import { AnimatedBarChart } from '@/components/charts/bar-chart';
import { LatencyDistributionChart } from '@/components/charts/latency-distribution';
import { FailureHeatmap } from '@/components/charts/heatmap';
import { fetchDashboard } from '@/lib/mock/services/dashboard';
import { fetchLatencyDistribution, fetchFailureHeatmap, fetchSparklineData, fetchRetryImpact } from '@/lib/mock/services/analytics';
import { fetchRecentIncidents } from '@/lib/mock/services/incidents';
import { Activity, CheckCircle2, Zap, TrendingUp, Clock, AlertTriangle, ArrowRight, Play } from 'lucide-react';
import Link from 'next/link';

const CINEMATIC_EASE = [0.16, 1, 0.3, 1];

export default function DashboardPage() {
	const [data, setData] = useState<any>(null);
	const [latencyDist, setLatencyDist] = useState<any>(null);
	const [heatmap, setHeatmap] = useState<any[]>([]);
	const [retryImpact, setRetryImpact] = useState<any>(null);
	const [incidents, setIncidents] = useState<any[]>([]);
	const [sparklines, setSparklines] = useState<Record<string, any[]>>({});
	const [loading, setLoading] = useState(true);
	const [liveMode, setLiveMode] = useState(true);

	useEffect(() => {
		async function load() {
			setLoading(true);
			const [
				dashboardData,
				latencyData,
				heatmapData,
				retryData,
				incidentsData,
				eventsSparkline,
				successSparkline,
				endpointsSparkline,
				healthSparkline
			] = await Promise.all([
				fetchDashboard(),
				fetchLatencyDistribution(),
				fetchFailureHeatmap(7),
				fetchRetryImpact(),
				fetchRecentIncidents(3),
				fetchSparklineData('events', 24),
				fetchSparklineData('success', 24),
				fetchSparklineData('endpoints', 24),
				fetchSparklineData('health', 24)
			]);
			
			setData(dashboardData);
			setLatencyDist(latencyData);
			setHeatmap(heatmapData);
			setRetryImpact(retryData);
			setIncidents(incidentsData);
			setSparklines({
				events: eventsSparkline,
				success: successSparkline,
				endpoints: endpointsSparkline,
				health: healthSparkline
			});
			setLoading(false);
		}
		load();

		if (liveMode) {
			const interval = setInterval(async () => {
				const [dashboardData, latencyData, heatmapData] = await Promise.all([
					fetchDashboard(),
					fetchLatencyDistribution(),
					fetchFailureHeatmap(7)
				]);
				setData(dashboardData);
				setLatencyDist(latencyData);
				setHeatmap(heatmapData);
			}, 10000); // Update every 10 seconds
			return () => clearInterval(interval);
		}
	}, [liveMode]);

	if (loading || !data || !latencyDist || !retryImpact) {
		return (
			<div className="flex h-full items-center justify-center min-h-[600px]">
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					className="text-muted-foreground"
				>
					Loading dashboard...
				</motion.div>
			</div>
		);
	}

	const statusDistribution = [
		{ name: 'Delivered', value: 85, color: 'hsl(142.1, 76.2%, 36.3%)' },
		{ name: 'Failed', value: 10, color: 'hsl(0, 72.2%, 50.6%)' },
		{ name: 'Pending', value: 5, color: 'hsl(47.9, 95.8%, 53.1%)' },
	];

	const endpointPerformance = [
		{ name: 'Orders API', delivered: 4520, failed: 120 },
		{ name: 'Payments API', delivered: 3890, failed: 95 },
		{ name: 'Refunds API', delivered: 1240, failed: 45 },
		{ name: 'Users API', delivered: 2890, failed: 78 },
	];

	return (
		<div className="space-y-6">
			<motion.div
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, ease: CINEMATIC_EASE }}
				className="flex items-center justify-between mb-8"
			>
				<div className="space-y-2">
					<h1 className="text-4xl font-bold tracking-tight">Dashboard</h1>
					<p className="text-muted-foreground text-lg">Real-time overview of your webhook infrastructure</p>
				</div>
				<Button
					variant={liveMode ? 'default' : 'outline'}
					onClick={() => setLiveMode(!liveMode)}
					className="gap-2"
				>
					<Play className={`h-4 w-4 ${liveMode ? 'animate-pulse' : ''}`} />
					{liveMode ? 'Live' : 'Enable Live'}
				</Button>
			</motion.div>

			{/* Primary Metrics with Sparklines */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.1, ease: CINEMATIC_EASE }}
				className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
			>
				<MetricCardEnhanced
					title="Events (24h)"
					value={data.totalEvents24h.toLocaleString()}
					change={{ value: 12.5, type: 'increase' }}
					icon={Activity}
					iconColor="text-blue-500"
					description="Last 24 hours"
					sparklineData={sparklines.events}
					sparklineColor="#00D9FF"
				/>
				<MetricCardEnhanced
					title="Success Rate"
					value={`${data.deliverySuccessRate}%`}
					change={{ value: 2.3, type: 'increase' }}
					icon={CheckCircle2}
					iconColor="text-green-500"
					description="Delivery success"
					sparklineData={sparklines.success}
					sparklineColor="#00FF88"
				/>
				<MetricCardEnhanced
					title="Active Endpoints"
					value={data.activeEndpoints}
					change={{ value: 3, type: 'increase' }}
					icon={Zap}
					iconColor="text-yellow-500"
					description="Currently active"
					sparklineData={sparklines.endpoints}
					sparklineColor="#FFD700"
				/>
				<MetricCardEnhanced
					title="Health Score"
					value={`${data.apiHealthScore}%`}
					change={{ value: 0.8, type: 'increase' }}
					icon={TrendingUp}
					iconColor="text-purple-500"
					description="System health"
					sparklineData={sparklines.health}
					sparklineColor="#8B5CF6"
				/>
			</motion.div>

			{/* Latency Distribution & Failure Heatmap */}
			<div className="grid gap-6 lg:grid-cols-2">
				<motion.div
					initial={{ opacity: 0, x: -20 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.5, delay: 0.2, ease: CINEMATIC_EASE }}
				>
					<Card>
						<CardHeader>
							<CardTitle>Latency Distribution</CardTitle>
							<CardDescription>Percentile breakdown of response times</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="h-[280px]">
								<LatencyDistributionChart data={latencyDist} />
							</div>
							<div className="grid grid-cols-5 gap-2 mt-4 pt-4 border-t border-border/50">
								<div className="text-center">
									<p className="text-xs text-muted-foreground">P50</p>
									<p className="text-sm font-bold">{latencyDist.p50}ms</p>
								</div>
								<div className="text-center">
									<p className="text-xs text-muted-foreground">P95</p>
									<p className="text-sm font-bold">{latencyDist.p95}ms</p>
								</div>
								<div className="text-center">
									<p className="text-xs text-muted-foreground">P99</p>
									<p className="text-sm font-bold">{latencyDist.p99}ms</p>
								</div>
								<div className="text-center">
									<p className="text-xs text-muted-foreground">P99.9</p>
									<p className="text-sm font-bold">{latencyDist.p999}ms</p>
								</div>
								<div className="text-center">
									<p className="text-xs text-muted-foreground">Mean</p>
									<p className="text-sm font-bold">{latencyDist.mean}ms</p>
								</div>
							</div>
						</CardContent>
					</Card>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, x: 20 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.5, delay: 0.3, ease: CINEMATIC_EASE }}
				>
					<Card>
						<CardHeader>
							<CardTitle>Failure Heatmap</CardTitle>
							<CardDescription>Failure patterns over the last 7 days</CardDescription>
						</CardHeader>
						<CardContent>
							<FailureHeatmap data={heatmap} days={7} />
						</CardContent>
					</Card>
				</motion.div>
			</div>

			{/* Main Charts Row */}
			<div className="grid gap-6 lg:grid-cols-3">
				<motion.div
					initial={{ opacity: 0, scale: 0.95 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.5, delay: 0.4, ease: CINEMATIC_EASE }}
					className="lg:col-span-2"
				>
					<Card className="h-full">
						<CardHeader>
							<div className="flex items-center justify-between">
								<div>
									<CardTitle>Event Throughput</CardTitle>
									<CardDescription className="mt-1">Events processed over the last 24 hours</CardDescription>
								</div>
								<div className="flex items-center gap-2 text-sm text-muted-foreground">
									<Clock className="h-4 w-4" />
									Last 24h
								</div>
							</div>
						</CardHeader>
						<CardContent>
							<div className="h-[380px]">
								<AnimatedAreaChart data={data.eventThroughput} dataKey="count" gradientId="throughput-gradient" showReferenceLine />
							</div>
						</CardContent>
					</Card>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, scale: 0.95 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.5, delay: 0.5, ease: CINEMATIC_EASE }}
				>
					<Card className="h-full">
						<CardHeader>
							<div>
								<CardTitle>Delivery Status</CardTitle>
								<CardDescription className="mt-1">Current delivery distribution</CardDescription>
							</div>
						</CardHeader>
						<CardContent>
							<div className="h-[380px]">
								<AnimatedPieChart data={statusDistribution} />
							</div>
						</CardContent>
					</Card>
				</motion.div>
			</div>

			{/* Retry Impact & Incident Timeline */}
			<div className="grid gap-6 lg:grid-cols-2">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.6, ease: CINEMATIC_EASE }}
				>
					<Card>
						<CardHeader>
							<CardTitle>Retry Impact Analysis</CardTitle>
							<CardDescription>Retry performance and impact metrics</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="space-y-6">
								<div className="grid grid-cols-2 gap-4">
									<div className="space-y-2">
										<p className="text-sm text-muted-foreground">Total Retries</p>
										<p className="text-3xl font-bold">{retryImpact.totalRetries.toLocaleString()}</p>
									</div>
									<div className="space-y-2">
										<p className="text-sm text-muted-foreground">Success Rate</p>
										<p className="text-3xl font-bold text-green-500">
											{((retryImpact.successfulRetries / retryImpact.totalRetries) * 100).toFixed(1)}%
										</p>
									</div>
								</div>
								<div className="space-y-2">
									<div className="flex items-center justify-between text-sm">
										<span className="text-muted-foreground">Successful Retries</span>
										<span className="font-medium">{retryImpact.successfulRetries}</span>
									</div>
									<div className="h-2 bg-muted rounded-full overflow-hidden">
										<motion.div
											initial={{ width: 0 }}
											animate={{ width: `${(retryImpact.successfulRetries / retryImpact.totalRetries) * 100}%` }}
											transition={{ duration: 1, delay: 0.8 }}
											className="h-full bg-green-500"
										/>
									</div>
								</div>
								<div className="space-y-2">
									<div className="flex items-center justify-between text-sm">
										<span className="text-muted-foreground">Failed Retries</span>
										<span className="font-medium text-red-500">{retryImpact.failedRetries}</span>
									</div>
									<div className="h-2 bg-muted rounded-full overflow-hidden">
										<motion.div
											initial={{ width: 0 }}
											animate={{ width: `${(retryImpact.failedRetries / retryImpact.totalRetries) * 100}%` }}
											transition={{ duration: 1, delay: 0.9 }}
											className="h-full bg-red-500"
										/>
									</div>
								</div>
								<div className="pt-4 border-t border-border/50">
									<div className="flex items-center justify-between">
										<span className="text-sm text-muted-foreground">Impact Score</span>
										<span className="text-2xl font-bold">{retryImpact.impactScore}/100</span>
									</div>
									<div className="h-2 bg-muted rounded-full overflow-hidden mt-2">
										<motion.div
											initial={{ width: 0 }}
											animate={{ width: `${retryImpact.impactScore}%` }}
											transition={{ duration: 1, delay: 1 }}
											className="h-full bg-primary"
										/>
									</div>
								</div>
							</div>
						</CardContent>
					</Card>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.7, ease: CINEMATIC_EASE }}
				>
					<Card>
						<CardHeader>
							<div className="flex items-center justify-between">
								<div>
									<CardTitle>Recent Incidents</CardTitle>
									<CardDescription>Latest system incidents and resolutions</CardDescription>
								</div>
								<Link href="/infrastructure">
									<Button variant="ghost" size="sm" className="gap-2">
										View All
										<ArrowRight className="h-4 w-4" />
									</Button>
								</Link>
							</div>
						</CardHeader>
						<CardContent>
							<AnimatePresence>
								<div className="space-y-4">
									{incidents.map((incident, index) => (
										<motion.div
											key={incident.id}
											initial={{ opacity: 0, x: -20 }}
											animate={{ opacity: 1, x: 0 }}
											exit={{ opacity: 0, x: 20 }}
											transition={{ delay: index * 0.1 }}
											className="p-4 rounded-lg border border-border/50 hover:border-primary/50 transition-colors"
										>
											<div className="flex items-start justify-between mb-2">
												<div className="flex-1">
													<div className="flex items-center gap-2 mb-1">
														<Badge
															className={
																incident.severity === 'critical'
																	? 'bg-red-500/20 text-red-500 border-red-500/50'
																	: incident.severity === 'high'
																	? 'bg-orange-500/20 text-orange-500 border-orange-500/50'
																	: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50'
															}
														>
															{incident.severity}
														</Badge>
														<Badge variant="outline" className="text-xs">
															{incident.status}
														</Badge>
													</div>
													<h4 className="font-semibold text-sm">{incident.title}</h4>
													<p className="text-xs text-muted-foreground mt-1">{incident.description}</p>
												</div>
											</div>
											<div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
												<span>{incident.affectedServices.length} services affected</span>
												<span>•</span>
												<span>{new Date(incident.startedAt).toLocaleString()}</span>
											</div>
										</motion.div>
									))}
								</div>
							</AnimatePresence>
						</CardContent>
					</Card>
				</motion.div>
			</div>

			{/* Performance & Real-time Activity */}
			<div className="grid gap-6 lg:grid-cols-2">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.8, ease: CINEMATIC_EASE }}
				>
					<Card className="h-full">
						<CardHeader>
							<div className="flex items-center justify-between">
								<div>
									<CardTitle>Endpoint Performance</CardTitle>
									<CardDescription className="mt-1">Delivered vs failed events by endpoint</CardDescription>
								</div>
							</div>
						</CardHeader>
						<CardContent>
							<div className="h-[320px]">
								<AnimatedBarChart
									data={endpointPerformance}
									dataKeys={['delivered', 'failed']}
									colors={['hsl(142.1, 76.2%, 36.3%)', 'hsl(0, 72.2%, 50.6%)']}
								/>
							</div>
						</CardContent>
					</Card>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.9, ease: CINEMATIC_EASE }}
				>
					<Card className="h-full">
						<CardHeader>
							<div className="flex items-center justify-between">
								<div>
									<CardTitle>Real-time Events Feed</CardTitle>
									<CardDescription className="mt-1">Live webhook events and deliveries</CardDescription>
								</div>
								{liveMode && (
									<div className="flex items-center gap-2">
										<div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
										<span className="text-xs text-green-500">Live</span>
									</div>
								)}
							</div>
						</CardHeader>
						<CardContent>
							<div className="max-h-[320px] overflow-y-auto">
								<AnimatePresence mode="popLayout">
									<Table>
										<TableHeader>
											<TableRow>
												<TableHead className="w-[140px]">Event</TableHead>
												<TableHead>Endpoint</TableHead>
												<TableHead className="w-[100px]">Status</TableHead>
												<TableHead className="w-[100px] text-right">Time</TableHead>
											</TableRow>
										</TableHeader>
										<TableBody>
											{data.recentEvents.slice(0, 10).map((event: any, index: number) => (
												<motion.tr
													key={event.id}
													layout
													initial={{ opacity: 0, x: -20 }}
													animate={{ opacity: 1, x: 0 }}
													exit={{ opacity: 0, x: 20 }}
													transition={{ delay: index * 0.03, duration: 0.3 }}
													className="hover:bg-accent/50 transition-colors cursor-pointer group"
												>
													<TableCell className="font-medium font-mono text-xs">{event.eventType}</TableCell>
													<TableCell className="text-muted-foreground truncate max-w-[200px] font-mono text-xs">
														{event.endpoint}
													</TableCell>
													<TableCell>
														<span
															className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium border ${
																event.status === 'success'
																	? 'bg-green-500/20 text-green-400 border-green-500/30'
																	: event.status === 'failed'
																	? 'bg-red-500/20 text-red-400 border-red-500/30'
																	: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
															}`}
														>
															<div
																className={`h-1.5 w-1.5 rounded-full ${
																	event.status === 'success'
																		? 'bg-green-400'
																		: event.status === 'failed'
																		? 'bg-red-400'
																		: 'bg-yellow-400'
																}`}
															/>
															{event.status}
														</span>
													</TableCell>
													<TableCell className="text-muted-foreground text-xs text-right font-mono">
														{new Date(event.timestamp).toLocaleTimeString('en-US', {
															hour: '2-digit',
															minute: '2-digit',
															second: '2-digit',
														})}
													</TableCell>
												</motion.tr>
											))}
										</TableBody>
									</Table>
								</AnimatePresence>
							</div>
						</CardContent>
					</Card>
				</motion.div>
			</div>

			{/* System Health Overview */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 1, ease: CINEMATIC_EASE }}
			>
				<Card>
					<CardHeader>
						<CardTitle>System Health Overview</CardTitle>
						<CardDescription>Real-time monitoring of critical system components</CardDescription>
					</CardHeader>
					<CardContent>
						<div className="grid gap-4 md:grid-cols-4">
							{[
								{ name: 'API Gateway', status: 'Operational', uptime: '99.98%', metric: '12ms avg latency' },
								{ name: 'Database', status: 'Healthy', uptime: '99.95%', metric: '12ms avg latency' },
								{ name: 'Worker Queue', status: 'Active', uptime: '99.99%', metric: '1,234 jobs/min' },
								{ name: 'Cache Layer', status: 'Optimal', uptime: '99.97%', metric: '98.5% hit rate' },
							].map((component, index) => (
								<motion.div
									key={component.name}
									initial={{ opacity: 0, scale: 0.9 }}
									animate={{ opacity: 1, scale: 1 }}
									transition={{ delay: 1.1 + index * 0.1 }}
									className="space-y-2 p-4 rounded-xl glass-light border border-border/50 hover:border-primary/50 transition-all"
								>
									<div className="flex items-center justify-between">
										<span className="text-sm text-muted-foreground">{component.name}</span>
										<div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
									</div>
									<p className="text-2xl font-bold">{component.status}</p>
									<p className="text-xs text-muted-foreground">{component.metric}</p>
									<p className="text-xs text-muted-foreground">{component.uptime} uptime</p>
								</motion.div>
							))}
						</div>
					</CardContent>
				</Card>
			</motion.div>
		</div>
	);
}
