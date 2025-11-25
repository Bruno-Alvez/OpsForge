'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from './card';
import { Badge } from './badge';
import { Button } from './button';
import { Sparkline } from '@/components/charts/sparkline';
import { ProviderLogo } from './provider-logo';
import { CheckCircle2, AlertTriangle, XCircle, ChevronDown, ChevronUp, Server, Activity } from 'lucide-react';
import { useState } from 'react';
import { InfrastructureService } from '@/lib/mock/services/infrastructure';
import { fetchServiceHistory } from '@/lib/mock/services/infrastructure';
import { useEffect } from 'react';

interface ServiceCardProps {
	service: InfrastructureService;
	onClick?: () => void;
}

const getStatusIcon = (status: string) => {
	switch (status) {
		case 'operational':
			return <CheckCircle2 className="h-4 w-4" />;
		case 'degraded':
			return <AlertTriangle className="h-4 w-4" />;
		case 'down':
			return <XCircle className="h-4 w-4" />;
		default:
			return <Server className="h-4 w-4" />;
	}
};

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

export function ServiceCard({ service, onClick }: ServiceCardProps) {
	const [expanded, setExpanded] = useState(false);
	const [history, setHistory] = useState<any[]>([]);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		if (expanded && history.length === 0) {
			setLoading(true);
			fetchServiceHistory(service.id, 24).then(data => {
				setHistory(data);
				setLoading(false);
			});
		}
	}, [expanded, service.id, history.length]);

	const sparklineData = history.map(h => ({
		time: h.time,
		value: h.responseTime
	}));

	const cpuData = history.map(h => ({
		time: h.time,
		value: h.cpu || 0
	}));

	const memoryData = history.map(h => ({
		time: h.time,
		value: h.memory || 0
	}));

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			whileHover={{ y: -2 }}
			className="group h-full flex"
		>
			<Card className="h-full w-full flex flex-col transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
				<CardHeader className="pb-3">
					<div className="flex items-start justify-between">
						<div className="flex items-center gap-3 flex-1">
							<ProviderLogo provider={service.provider} size={32} />
							<div className="flex-1 min-w-0">
								<CardTitle className="text-base font-semibold truncate">{service.name}</CardTitle>
								<div className="flex items-center gap-2 mt-1">
									<Badge variant="outline" className="text-xs">
										{service.type}
									</Badge>
									{service.region && (
										<span className="text-xs text-muted-foreground">{service.region}</span>
									)}
								</div>
							</div>
						</div>
						<Badge className={getStatusColor(service.status)}>
							{getStatusIcon(service.status)}
							<span className="ml-1 capitalize">{service.status}</span>
						</Badge>
					</div>
				</CardHeader>
				<CardContent className="space-y-4 flex-1 flex flex-col">
					<div className="flex-1 space-y-4">
						{/* Quick Stats */}
						<div className="grid grid-cols-3 gap-3">
							<div>
								<p className="text-xs text-muted-foreground">Uptime</p>
								<p className="text-lg font-bold">{service.uptime.toFixed(2)}%</p>
							</div>
							<div>
								<p className="text-xs text-muted-foreground">Response</p>
								<p className="text-lg font-bold">{service.responseTime}ms</p>
							</div>
							<div>
								<p className="text-xs text-muted-foreground">Status</p>
								<div className="flex items-center gap-1 mt-1">
									<div className={`h-2 w-2 rounded-full ${
										service.status === 'operational' ? 'bg-green-500' :
										service.status === 'degraded' ? 'bg-yellow-500' : 'bg-red-500'
									} animate-pulse`} />
									<span className="text-xs capitalize">{service.status}</span>
								</div>
							</div>
						</div>

						{/* Resource Usage */}
						{service.cpu !== undefined && service.memory !== undefined && (
							<div className="space-y-2 pt-2 border-t border-border/50">
								<div className="flex items-center justify-between text-xs">
									<span className="text-muted-foreground">CPU</span>
									<span className="font-medium">{service.cpu}%</span>
								</div>
								<div className="h-1.5 bg-muted rounded-full overflow-hidden">
									<motion.div
										initial={{ width: 0 }}
										animate={{ width: `${service.cpu}%` }}
										transition={{ duration: 0.5 }}
										className={`h-full ${
											service.cpu > 80 ? 'bg-red-500' :
											service.cpu > 60 ? 'bg-yellow-500' : 'bg-green-500'
										}`}
									/>
								</div>
								<div className="flex items-center justify-between text-xs">
									<span className="text-muted-foreground">Memory</span>
									<span className="font-medium">{service.memory}%</span>
								</div>
								<div className="h-1.5 bg-muted rounded-full overflow-hidden">
									<motion.div
										initial={{ width: 0 }}
										animate={{ width: `${service.memory}%` }}
										transition={{ duration: 0.5, delay: 0.1 }}
										className={`h-full ${
											service.memory > 80 ? 'bg-red-500' :
											service.memory > 60 ? 'bg-yellow-500' : 'bg-green-500'
										}`}
									/>
								</div>
							</div>
						)}

						{/* Incidents */}
						{service.incidents && service.incidents.length > 0 && (
							<div className="pt-2 border-t border-border/50">
								{service.incidents.map(incident => (
									<div key={incident.id} className="flex items-start gap-2 p-2 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
										<AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
										<div className="flex-1 min-w-0">
											<p className="text-xs font-medium">{incident.description}</p>
											<p className="text-xs text-muted-foreground mt-1">
												{new Date(incident.startedAt).toLocaleString()}
											</p>
										</div>
									</div>
								))}
							</div>
						)}
					</div>

					{/* Expand Button */}
					<Button
						variant="ghost"
						size="sm"
						className="w-full mt-auto"
						onClick={() => setExpanded(!expanded)}
					>
						{expanded ? (
							<>
								<ChevronUp className="h-4 w-4 mr-2" />
								Hide Details
							</>
						) : (
							<>
								<ChevronDown className="h-4 w-4 mr-2" />
								Show Details
							</>
						)}
					</Button>

					{/* Expanded Content */}
					<AnimatePresence>
						{expanded && (
							<motion.div
								initial={{ height: 0, opacity: 0 }}
								animate={{ height: 'auto', opacity: 1 }}
								exit={{ height: 0, opacity: 0 }}
								transition={{ duration: 0.3 }}
								className="space-y-4 pt-4 border-t border-border/50 overflow-hidden"
							>
								{loading ? (
									<div className="text-center text-sm text-muted-foreground py-4">Loading history...</div>
								) : (
									<>
										{sparklineData.length > 0 && (
											<div>
												<p className="text-xs text-muted-foreground mb-2">Response Time (24h)</p>
												<div className="h-16">
													<Sparkline data={sparklineData} color="hsl(217.2, 91.2%, 59.8%)" fill />
												</div>
											</div>
										)}
										{cpuData.length > 0 && (
											<div>
												<p className="text-xs text-muted-foreground mb-2">CPU Usage (24h)</p>
												<div className="h-16">
													<Sparkline data={cpuData} color="hsl(0, 72.2%, 50.6%)" fill />
												</div>
											</div>
										)}
										{memoryData.length > 0 && (
											<div>
												<p className="text-xs text-muted-foreground mb-2">Memory Usage (24h)</p>
												<div className="h-16">
													<Sparkline data={memoryData} color="hsl(47.9, 95.8%, 53.1%)" fill />
												</div>
											</div>
										)}
										{service.endpoint && (
											<div>
												<p className="text-xs text-muted-foreground mb-1">Endpoint</p>
												<p className="text-xs font-mono break-all">{service.endpoint}</p>
											</div>
										)}
										{service.dependencies && service.dependencies.length > 0 && (
											<div>
												<p className="text-xs text-muted-foreground mb-2">Dependencies</p>
												<div className="flex flex-wrap gap-1">
													{service.dependencies.map(depId => (
														<Badge key={depId} variant="outline" className="text-xs">
															Service {depId}
														</Badge>
													))}
												</div>
											</div>
										)}
									</>
								)}
							</motion.div>
						)}
					</AnimatePresence>
				</CardContent>
			</Card>
		</motion.div>
	);
}

