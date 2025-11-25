'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MetricCardEnhanced } from '@/components/ui/metric-card-enhanced';
import { ServiceCard } from '@/components/ui/service-card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ProviderLogo } from '@/components/ui/provider-logo';
import { fetchInfrastructureServices, fetchInfrastructureMetrics, fetchRegionStatus, type InfrastructureService, type InfrastructureMetrics, type RegionStatus } from '@/lib/mock/services/infrastructure';
import { fetchSparklineData } from '@/lib/mock/services/analytics';
import { Plus, Globe, Activity, TrendingUp, AlertTriangle, CheckCircle2, Server, Clock } from 'lucide-react';

const CINEMATIC_EASE = [0.16, 1, 0.3, 1];

const getStatusColor = (status: string) => {
	switch (status) {
		case 'operational':
			return 'bg-green-500/20 text-green-500 border-green-500/50';
		case 'degraded':
			return 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50';
		case 'down':
			return 'bg-red-500/20 text-red-500 border-red-500/50';
		case 'maintenance':
			return 'bg-blue-500/20 text-blue-500 border-blue-500/50';
		default:
			return 'bg-gray-500/20 text-gray-500 border-gray-500/50';
	}
};

export default function InfrastructurePage() {
	const [services, setServices] = useState<InfrastructureService[]>([]);
	const [metrics, setMetrics] = useState<InfrastructureMetrics | null>(null);
	const [regions, setRegions] = useState<RegionStatus[]>([]);
	const [sparklines, setSparklines] = useState<Record<string, any[]>>({});
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		async function load() {
			setLoading(true);
			const [servicesData, metricsData, regionsData, servicesSparkline, uptimeSparkline, responseSparkline] = await Promise.all([
				fetchInfrastructureServices(),
				fetchInfrastructureMetrics(),
				fetchRegionStatus(),
				fetchSparklineData('services', 24),
				fetchSparklineData('uptime', 24),
				fetchSparklineData('response', 24)
			]);
			setServices(servicesData);
			setMetrics(metricsData);
			setRegions(regionsData);
			setSparklines({
				services: servicesSparkline,
				uptime: uptimeSparkline,
				response: responseSparkline
			});
			setLoading(false);
		}
		load();
	}, []);

	if (loading || !metrics) {
		return (
			<div className="flex h-full items-center justify-center">
				<div className="text-muted-foreground">Loading infrastructure data...</div>
			</div>
		);
	}

	const operationalServices = services.filter(s => s.status === 'operational');
	const degradedServices = services.filter(s => s.status === 'degraded');
	const downServices = services.filter(s => s.status === 'down');

	return (
		<div className="space-y-6">
			<motion.div
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, ease: CINEMATIC_EASE }}
				className="flex items-center justify-between mb-8"
			>
				<div>
					<h1 className="text-4xl font-bold tracking-tight">Infrastructure</h1>
					<p className="text-muted-foreground text-lg mt-1">Monitor your distributed infrastructure across all providers</p>
				</div>
				<Button className="gap-2">
					<Plus className="h-4 w-4" />
					Add Service
				</Button>
			</motion.div>

			{/* Metrics Overview with Sparklines */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.1, ease: CINEMATIC_EASE }}
				className="grid gap-4 md:grid-cols-4"
			>
				<MetricCardEnhanced
					title="Total Services"
					value={metrics.totalServices}
					description="Monitored services"
					sparklineData={sparklines.services}
					sparklineColor="#00D9FF"
				/>
				<MetricCardEnhanced
					title="Operational"
					value={metrics.operational}
					change={{ value: 0, type: 'neutral' }}
					description={`${((metrics.operational / metrics.totalServices) * 100).toFixed(1)}% uptime`}
					sparklineData={sparklines.uptime}
					sparklineColor="#00FF88"
				/>
				<MetricCardEnhanced
					title="Average Response"
					value={`${metrics.averageResponseTime}ms`}
					change={{ value: -5.2, type: 'increase' }}
					description="Across all services"
					sparklineData={sparklines.response}
					sparklineColor="#FFD700"
				/>
				<MetricCardEnhanced
					title="Overall Uptime"
					value={`${metrics.uptime.toFixed(2)}%`}
					change={{ value: 0.1, type: 'increase' }}
					description="Last 30 days"
					sparklineData={sparklines.uptime}
					sparklineColor="#8B5CF6"
				/>
			</motion.div>

			{/* Status Summary */}
			<div className="grid gap-4 md:grid-cols-3">
				<motion.div
					initial={{ opacity: 0, x: -20 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.5, delay: 0.2, ease: CINEMATIC_EASE }}
				>
					<Card>
						<CardContent className="p-6">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm text-muted-foreground mb-1">Operational</p>
									<p className="text-3xl font-bold text-green-500">{operationalServices.length}</p>
								</div>
								<div className="h-12 w-12 rounded-full bg-green-500/20 flex items-center justify-center">
									<Activity className="h-6 w-6 text-green-500" />
								</div>
							</div>
						</CardContent>
					</Card>
				</motion.div>
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.3, ease: CINEMATIC_EASE }}
				>
					<Card>
						<CardContent className="p-6">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm text-muted-foreground mb-1">Degraded</p>
									<p className="text-3xl font-bold text-yellow-500">{degradedServices.length}</p>
								</div>
								<div className="h-12 w-12 rounded-full bg-yellow-500/20 flex items-center justify-center">
									<AlertTriangle className="h-6 w-6 text-yellow-500" />
								</div>
							</div>
						</CardContent>
					</Card>
				</motion.div>
				<motion.div
					initial={{ opacity: 0, x: 20 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.5, delay: 0.4, ease: CINEMATIC_EASE }}
				>
					<Card>
						<CardContent className="p-6">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm text-muted-foreground mb-1">Down</p>
									<p className="text-3xl font-bold text-red-500">{downServices.length}</p>
								</div>
								<div className="h-12 w-12 rounded-full bg-red-500/20 flex items-center justify-center">
									<AlertTriangle className="h-6 w-6 text-red-500" />
								</div>
							</div>
						</CardContent>
					</Card>
				</motion.div>
			</div>

			{/* Multi-Region Status */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.5, ease: CINEMATIC_EASE }}
			>
				<Card>
					<CardHeader>
						<div className="flex items-center justify-between">
							<div>
								<CardTitle>Multi-Region Status</CardTitle>
								<CardDescription>Service distribution and health across regions</CardDescription>
							</div>
							<Globe className="h-5 w-5 text-muted-foreground" />
						</div>
					</CardHeader>
					<CardContent>
						<div className="grid gap-4 md:grid-cols-4">
							{regions.map((region, index) => (
								<motion.div
									key={region.region}
									initial={{ opacity: 0, scale: 0.9 }}
									animate={{ opacity: 1, scale: 1 }}
									transition={{ delay: 0.6 + index * 0.1 }}
									className="p-4 rounded-lg border border-border/50 hover:border-primary/50 transition-colors"
								>
									<div className="flex items-center justify-between mb-3">
										<span className="font-semibold text-sm">{region.region}</span>
										<Badge variant="outline" className={
											region.operational === region.services
												? 'bg-green-500/10 text-green-500 border-green-500/30'
												: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/30'
										}>
											{region.operational}/{region.services}
										</Badge>
									</div>
									<div className="space-y-2">
										<div className="flex items-center justify-between text-xs">
											<span className="text-muted-foreground">Uptime</span>
											<span className="font-medium">{region.uptime.toFixed(2)}%</span>
										</div>
										<div className="flex items-center justify-between text-xs">
											<span className="text-muted-foreground">Avg Response</span>
											<span className="font-medium">{region.avgResponseTime}ms</span>
										</div>
									</div>
								</motion.div>
							))}
						</div>
					</CardContent>
				</Card>
			</motion.div>

			{/* Services Grid/List View */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.6, ease: CINEMATIC_EASE }}
				className="space-y-6"
			>
				<Tabs defaultValue="grid" className="space-y-6">
					<div className="flex items-center justify-between">
						<CardTitle>All Services</CardTitle>
						<TabsList>
							<TabsTrigger value="grid">Grid</TabsTrigger>
							<TabsTrigger value="list">List</TabsTrigger>
						</TabsList>
					</div>
				<TabsContent value="grid">
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.5, delay: 0.7 }}
						className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr"
					>
						<AnimatePresence mode="popLayout">
							{services.map((service, index) => (
								<motion.div
									key={service.id}
									initial={{ opacity: 0, y: 20 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, y: -20 }}
									transition={{ delay: index * 0.05, duration: 0.3 }}
								>
									<ServiceCard service={service} />
								</motion.div>
							))}
						</AnimatePresence>
					</motion.div>
				</TabsContent>

				<TabsContent value="list">
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.5, delay: 0.7 }}
					>
						<Card>
							<CardContent className="p-0">
								<Table>
									<TableHeader>
										<TableRow>
											<TableHead>Service</TableHead>
											<TableHead>Provider</TableHead>
											<TableHead>Type</TableHead>
											<TableHead>Status</TableHead>
											<TableHead>Uptime</TableHead>
											<TableHead>Response Time</TableHead>
											<TableHead>Resources</TableHead>
											<TableHead>Last Checked</TableHead>
										</TableRow>
									</TableHeader>
									<TableBody>
										{services.map((service, index) => (
											<motion.tr
												key={service.id}
												initial={{ opacity: 0, x: -20 }}
												animate={{ opacity: 1, x: 0 }}
												transition={{ delay: index * 0.05 }}
												className="border-b border-border/50 hover:bg-accent/5 transition-colors cursor-pointer"
											>
												<TableCell className="font-medium">
													<div className="flex items-center gap-2">
														<Server className="h-4 w-4 text-muted-foreground" />
														{service.name}
													</div>
												</TableCell>
												<TableCell>
													<div className="flex items-center gap-2">
														<ProviderLogo provider={service.provider} size={20} />
														<span>{service.provider}</span>
													</div>
												</TableCell>
												<TableCell>
													<Badge variant="outline" className="text-xs">
														{service.type}
													</Badge>
												</TableCell>
												<TableCell>
													<Badge className={getStatusColor(service.status)}>
														{service.status === 'operational' && <CheckCircle2 className="h-3 w-3 mr-1" />}
														{service.status === 'degraded' && <AlertTriangle className="h-3 w-3 mr-1" />}
														{service.status === 'down' && <AlertTriangle className="h-3 w-3 mr-1" />}
														{service.status.charAt(0).toUpperCase() + service.status.slice(1)}
													</Badge>
												</TableCell>
												<TableCell>
													<span className="font-medium">{service.uptime.toFixed(2)}%</span>
												</TableCell>
												<TableCell>
													<div className="flex items-center gap-2">
														<Activity className="h-3 w-3 text-muted-foreground" />
														<span>{service.responseTime}ms</span>
													</div>
												</TableCell>
												<TableCell>
													{service.cpu !== undefined && service.memory !== undefined ? (
														<div className="flex items-center gap-3 text-xs text-muted-foreground">
															<span>CPU: {service.cpu}%</span>
															<span>RAM: {service.memory}%</span>
														</div>
													) : (
														<span className="text-muted-foreground text-xs">N/A</span>
													)}
												</TableCell>
												<TableCell>
													<div className="flex items-center gap-2 text-xs text-muted-foreground">
														<Clock className="h-3 w-3" />
														{new Date(service.lastChecked).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
													</div>
												</TableCell>
											</motion.tr>
										))}
									</TableBody>
								</Table>
							</CardContent>
						</Card>
					</motion.div>
				</TabsContent>
				</Tabs>
			</motion.div>
		</div>
	);
}
