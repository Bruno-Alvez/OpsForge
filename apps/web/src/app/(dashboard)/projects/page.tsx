'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ArrowRight, FolderKanban, TrendingUp, TrendingDown, Settings, BarChart3, Webhook, MoreVertical, Clock, Activity } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Sparkline } from '@/components/charts/sparkline';
import { MetricCardEnhanced } from '@/components/ui/metric-card-enhanced';
import { fetchProjects, createProject } from '@/lib/mock/services/projects';
import { fetchSparklineData } from '@/lib/mock/services/analytics';
import type { Project } from '@/lib/mock/services/projects';

const CINEMATIC_EASE = [0.16, 1, 0.3, 1];

const getImportanceColor = (importance?: string) => {
	switch (importance) {
		case 'critical':
			return 'bg-red-500/20 text-red-500 border-red-500/50';
		case 'high':
			return 'bg-orange-500/20 text-orange-500 border-orange-500/50';
		case 'medium':
			return 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50';
		default:
			return 'bg-blue-500/20 text-blue-500 border-blue-500/50';
	}
};

const formatTimeAgo = (date: string) => {
	const now = new Date();
	const then = new Date(date);
	const diffMs = now.getTime() - then.getTime();
	const diffMins = Math.floor(diffMs / 60000);
	const diffHours = Math.floor(diffMs / 3600000);
	const diffDays = Math.floor(diffMs / 86400000);

	if (diffMins < 1) return 'Just now';
	if (diffMins < 60) return `${diffMins}m ago`;
	if (diffHours < 24) return `${diffHours}h ago`;
	return `${diffDays}d ago`;
};

export default function ProjectsPage() {
	const router = useRouter();
	const [projects, setProjects] = useState<Project[]>([]);
	const [loading, setLoading] = useState(true);
	const [open, setOpen] = useState(false);
	const [name, setName] = useState('');
	const [slug, setSlug] = useState('');
	const [description, setDescription] = useState('');
	const [sparklines, setSparklines] = useState<Record<string, any[]>>({});
	const [kpis, setKpis] = useState({
		totalProjects: 0,
		totalEndpoints: 0,
		totalEvents: 0,
		avgGrowth: 0
	});

	useEffect(() => {
		async function load() {
			const result = await fetchProjects();
			setProjects(result);
			
			// Calculate KPIs
			const totalEndpoints = result.reduce((sum, p) => sum + p.endpointCount, 0);
			const totalEvents = result.reduce((sum, p) => sum + p.eventCount, 0);
			const avgGrowth = result.reduce((sum, p) => sum + (p.growth7d || 0), 0) / result.length;
			
			setKpis({
				totalProjects: result.length,
				totalEndpoints,
				totalEvents,
				avgGrowth
			});

			// Load sparklines
			const [projectsSparkline, endpointsSparkline, eventsSparkline] = await Promise.all([
				fetchSparklineData('projects', 24),
				fetchSparklineData('endpoints', 24),
				fetchSparklineData('events', 24)
			]);

			setSparklines({
				projects: projectsSparkline,
				endpoints: endpointsSparkline,
				events: eventsSparkline
			});
			
			setLoading(false);
		}
		load();
	}, []);

	const handleCreate = async () => {
		const project = await createProject(name, slug, description);
		setProjects([...projects, project]);
		setOpen(false);
		setName('');
		setSlug('');
		setDescription('');
	};

	if (loading) {
		return (
			<div className="flex h-full items-center justify-center">
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					className="text-muted-foreground"
				>
					Loading projects...
				</motion.div>
			</div>
		);
	}

	return (
		<div className="space-y-6">
			<motion.div
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, ease: CINEMATIC_EASE }}
				className="flex items-center justify-between"
			>
				<div className="space-y-2">
					<h1 className="text-4xl font-bold tracking-tight">Projects</h1>
					<p className="text-muted-foreground text-lg">Organize and manage your webhook integrations</p>
				</div>
				<Dialog open={open} onOpenChange={setOpen}>
					<DialogTrigger asChild>
						<motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
							<Button className="gap-2 shadow-lg shadow-primary/20">
								<Plus className="h-4 w-4" />
								Create Project
							</Button>
						</motion.div>
					</DialogTrigger>
					<DialogContent className="glass-card border-border/50">
						<DialogHeader>
							<DialogTitle>Create New Project</DialogTitle>
							<DialogDescription>Set up a new project to organize your webhook endpoints</DialogDescription>
						</DialogHeader>
						<div className="space-y-4 py-4">
							<div className="space-y-2">
								<Label htmlFor="name">Project Name</Label>
								<Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="My Awesome Project" />
							</div>
							<div className="space-y-2">
								<Label htmlFor="slug">Slug</Label>
								<Input id="slug" value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="my-awesome-project" />
							</div>
							<div className="space-y-2">
								<Label htmlFor="description">Description</Label>
								<Input id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Brief description of your project" />
							</div>
						</div>
						<DialogFooter>
							<Button onClick={handleCreate} className="w-full">Create Project</Button>
						</DialogFooter>
					</DialogContent>
				</Dialog>
			</motion.div>

			{/* KPIs */}
			{!loading && projects.length > 0 && (
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.1, ease: CINEMATIC_EASE }}
					className="grid gap-4 md:grid-cols-4"
				>
					<MetricCardEnhanced
						title="Total Projects"
						value={kpis.totalProjects}
						description="Active projects"
						icon={FolderKanban}
						iconColor="text-blue-500"
						sparklineData={sparklines.projects}
						sparklineColor="#00D9FF"
					/>
					<MetricCardEnhanced
						title="Total Endpoints"
						value={kpis.totalEndpoints}
						description="Across all projects"
						icon={Webhook}
						iconColor="text-purple-500"
						sparklineData={sparklines.endpoints}
						sparklineColor="#8B5CF6"
					/>
					<MetricCardEnhanced
						title="Total Events"
						value={kpis.totalEvents.toLocaleString()}
						description="All time"
						icon={Activity}
						iconColor="text-green-500"
						sparklineData={sparklines.events}
						sparklineColor="#00FF88"
					/>
					<MetricCardEnhanced
						title="Avg Growth (7d)"
						value={`${kpis.avgGrowth > 0 ? '+' : ''}${kpis.avgGrowth.toFixed(1)}%`}
						change={{ value: Math.abs(kpis.avgGrowth), type: kpis.avgGrowth > 0 ? 'increase' : 'decrease' }}
						description="Average project growth"
						icon={TrendingUp}
						iconColor="text-yellow-500"
						sparklineData={sparklines.projects}
						sparklineColor="#FFD700"
					/>
				</motion.div>
			)}

			{projects.length === 0 ? (
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					className="flex flex-col items-center justify-center py-24 text-center"
				>
					<div className="p-6 rounded-full bg-primary/10 mb-4">
						<FolderKanban className="h-12 w-12 text-primary" />
					</div>
					<h3 className="text-xl font-semibold mb-2">No projects yet</h3>
					<p className="text-muted-foreground mb-6 max-w-md">Get started by creating your first project to organize your webhooks</p>
					<Button onClick={() => setOpen(true)} className="gap-2">
						<Plus className="h-4 w-4" />
						Create Your First Project
					</Button>
				</motion.div>
			) : (
				<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
					<AnimatePresence mode="popLayout">
						{projects.map((project, index) => {
							const sparklineData = project.eventTrend?.map(t => ({
								time: t.time,
								value: t.count
							})) || [];

							return (
								<motion.div
									key={project.id}
									initial={{ opacity: 0, y: 20 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, y: -20 }}
									transition={{ delay: index * 0.1, duration: 0.4, ease: CINEMATIC_EASE }}
									whileHover={{ y: -8, transition: { duration: 0.2 } }}
									className="h-full"
								>
									<Card
										className="cursor-pointer h-full transition-all duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 group flex flex-col relative"
										onClick={() => router.push(`/projects/${project.id}`)}
									>
										<CardHeader>
											<div className="flex items-start justify-between mb-2">
												<div className="space-y-1 flex-1">
													<div className="flex items-center gap-2">
														<CardTitle className="group-hover:text-primary transition-colors">{project.name}</CardTitle>
														{project.importance && (
															<Badge className={getImportanceColor(project.importance)} variant="outline">
																{project.importance}
															</Badge>
														)}
													</div>
													<CardDescription className="line-clamp-2">{project.description || 'No description provided'}</CardDescription>
												</div>
												<DropdownMenu>
													<DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
														<Button variant="ghost" size="icon" className="h-8 w-8">
															<MoreVertical className="h-4 w-4" />
														</Button>
													</DropdownMenuTrigger>
													<DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
														<DropdownMenuItem onClick={() => router.push(`/projects/${project.id}`)}>
															<BarChart3 className="h-4 w-4 mr-2" />
															Analytics
														</DropdownMenuItem>
														<DropdownMenuItem onClick={() => router.push(`/projects/${project.id}/endpoints`)}>
															<Webhook className="h-4 w-4 mr-2" />
															Endpoints
														</DropdownMenuItem>
														<DropdownMenuItem onClick={() => router.push(`/projects/${project.id}`)}>
															<Settings className="h-4 w-4 mr-2" />
															Settings
														</DropdownMenuItem>
													</DropdownMenuContent>
												</DropdownMenu>
											</div>
										</CardHeader>
										<CardContent className="flex-1 flex flex-col">
											{/* Metrics */}
											<div className="grid grid-cols-2 gap-4 mb-4">
												<div className="space-y-1">
													<p className="text-xs text-muted-foreground">Endpoints</p>
													<p className="text-2xl font-bold">{project.endpointCount}</p>
												</div>
												<div className="space-y-1 text-right">
													<p className="text-xs text-muted-foreground">Total Events</p>
													<p className="text-2xl font-bold">{project.eventCount.toLocaleString()}</p>
												</div>
											</div>

											{/* Growth Indicator */}
											{project.growth7d !== undefined && (
												<div className="mb-4 p-3 rounded-lg border border-border/50 bg-muted/20">
													<div className="flex items-center justify-between mb-2">
														<span className="text-xs text-muted-foreground">Growth (7d)</span>
														<div className={`flex items-center gap-1 text-xs font-medium ${
															project.growth7d > 0 ? 'text-green-500' : 'text-red-500'
														}`}>
															{project.growth7d > 0 ? (
																<TrendingUp className="h-3 w-3" />
															) : (
																<TrendingDown className="h-3 w-3" />
															)}
															{Math.abs(project.growth7d).toFixed(1)}%
														</div>
													</div>
													{sparklineData.length > 0 && (
														<div className="h-12 -mx-1">
															<Sparkline
																data={sparklineData}
																color={project.growth7d > 0 ? '#00FF88' : '#FF6B6B'}
																fill
															/>
														</div>
													)}
												</div>
											)}

											{/* Last Activity */}
											{project.lastActivity && (
												<div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
													<Clock className="h-3 w-3" />
													<span>Last activity {formatTimeAgo(project.lastActivity)}</span>
												</div>
											)}

											{/* Footer */}
											<div className="mt-auto pt-4 border-t border-border/50 flex items-center justify-between">
												<p className="text-xs text-muted-foreground">
													Created {new Date(project.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
												</p>
												<ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
											</div>
										</CardContent>
									</Card>
								</motion.div>
							);
						})}
					</AnimatePresence>
				</div>
			)}
		</div>
	);
}
