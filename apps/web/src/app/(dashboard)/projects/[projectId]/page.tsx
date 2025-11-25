'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MetricCardEnhanced } from '@/components/ui/metric-card-enhanced';
import { fetchProject } from '@/lib/mock/services/projects';
import { fetchEndpoints } from '@/lib/mock/services/endpoints';
import { fetchEvents } from '@/lib/mock/services/events';
import { fetchMonitors } from '@/lib/mock/services/monitors';
import { fetchSparklineData } from '@/lib/mock/services/analytics';
import type { Project } from '@/lib/mock/services/projects';
import type { Endpoint } from '@/lib/mock/services/endpoints';
import type { WebhookEvent } from '@/lib/mock/services/events';
import type { Monitor } from '@/lib/mock/services/monitors';
import { EndpointsTab } from './endpoints-tab';
import { EventsTab } from './events-tab';
import { MonitorsTab } from './monitors-tab';
import { Webhook, Activity, TrendingUp, CheckCircle2 } from 'lucide-react';

export default function ProjectDetailPage() {
	const params = useParams();
	const projectId = params.projectId as string;
	const [project, setProject] = useState<Project | null>(null);
	const [loading, setLoading] = useState(true);
	const [sparklines, setSparklines] = useState<Record<string, any[]>>({});

	useEffect(() => {
		async function load() {
			const proj = await fetchProject(projectId);
			setProject(proj);
			
			// Load sparklines
			const [endpointsSparkline, eventsSparkline, growthSparkline] = await Promise.all([
				fetchSparklineData('endpoints', 24),
				fetchSparklineData('events', 24),
				fetchSparklineData('growth', 24)
			]);

			setSparklines({
				endpoints: endpointsSparkline,
				events: eventsSparkline,
				growth: growthSparkline
			});
			
			setLoading(false);
		}
		load();
	}, [projectId]);

	if (loading || !project) {
		return (
			<div className="flex h-full items-center justify-center">
				<div className="text-muted-foreground">Loading...</div>
			</div>
		);
	}

	return (
		<div className="space-y-6">
			<motion.div
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
			>
				<h1 className="text-4xl font-bold tracking-tight">{project.name}</h1>
				<p className="text-muted-foreground text-lg mt-1">{project.description || 'No description'}</p>
			</motion.div>

			{/* KPIs */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.1 }}
				className="grid gap-4 md:grid-cols-4"
			>
				<MetricCardEnhanced
					title="Endpoints"
					value={project.endpointCount}
					description="Active endpoints"
					icon={Webhook}
					iconColor="text-purple-500"
					sparklineData={sparklines.endpoints}
					sparklineColor="#8B5CF6"
				/>
				<MetricCardEnhanced
					title="Total Events"
					value={project.eventCount.toLocaleString()}
					description="All time events"
					icon={Activity}
					iconColor="text-blue-500"
					sparklineData={sparklines.events}
					sparklineColor="#00D9FF"
				/>
				<MetricCardEnhanced
					title="Growth (7d)"
					value={`${project.growth7d !== undefined && project.growth7d > 0 ? '+' : ''}${project.growth7d?.toFixed(1) || '0.0'}%`}
					change={project.growth7d !== undefined ? { value: Math.abs(project.growth7d), type: project.growth7d > 0 ? 'increase' : 'decrease' } : undefined}
					description="Last 7 days"
					icon={TrendingUp}
					iconColor="text-yellow-500"
					sparklineData={sparklines.growth}
					sparklineColor="#FFD700"
				/>
				<MetricCardEnhanced
					title="Status"
					value="Active"
					description="Project status"
					icon={CheckCircle2}
					iconColor="text-green-500"
					sparklineData={sparklines.events}
					sparklineColor="#00FF88"
				/>
			</motion.div>

			<Tabs defaultValue="overview" className="space-y-4">
				<TabsList>
					<TabsTrigger value="overview">Overview</TabsTrigger>
					<TabsTrigger value="endpoints">Endpoints</TabsTrigger>
					<TabsTrigger value="events">Events</TabsTrigger>
					<TabsTrigger value="monitors">Monitors</TabsTrigger>
					<TabsTrigger value="settings">Settings</TabsTrigger>
				</TabsList>

				<TabsContent value="overview" className="space-y-4">
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ delay: 0.2 }}
					>
						<Card>
							<CardHeader>
								<CardTitle>Project Information</CardTitle>
								<CardDescription>Project details and metadata</CardDescription>
							</CardHeader>
							<CardContent>
								<div className="grid gap-4 md:grid-cols-2">
									<div>
										<p className="text-sm text-muted-foreground mb-1">Created</p>
										<p className="font-medium">{new Date(project.createdAt).toLocaleDateString()}</p>
									</div>
									<div>
										<p className="text-sm text-muted-foreground mb-1">Last Updated</p>
										<p className="font-medium">{new Date(project.updatedAt).toLocaleDateString()}</p>
									</div>
									{project.lastActivity && (
										<div>
											<p className="text-sm text-muted-foreground mb-1">Last Activity</p>
											<p className="font-medium">{new Date(project.lastActivity).toLocaleString()}</p>
										</div>
									)}
									{project.importance && (
										<div>
											<p className="text-sm text-muted-foreground mb-1">Importance</p>
											<p className="font-medium capitalize">{project.importance}</p>
										</div>
									)}
								</div>
							</CardContent>
						</Card>
					</motion.div>
				</TabsContent>

				<TabsContent value="endpoints">
					<EndpointsTab projectId={projectId} />
				</TabsContent>

				<TabsContent value="events">
					<EventsTab projectId={projectId} />
				</TabsContent>

				<TabsContent value="monitors">
					<MonitorsTab projectId={projectId} />
				</TabsContent>

				<TabsContent value="settings">
					<Card>
						<CardHeader>
							<CardTitle>Project Settings</CardTitle>
							<CardDescription>Manage project configuration</CardDescription>
						</CardHeader>
						<CardContent>
							<p className="text-sm text-muted-foreground">Settings coming soon...</p>
						</CardContent>
					</Card>
				</TabsContent>
			</Tabs>
		</div>
	);
}

