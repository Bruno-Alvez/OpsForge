'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Target, TrendingUp, TrendingDown, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { MetricCardEnhanced } from '@/components/ui/metric-card-enhanced';
import { AnimatedAreaChart } from '@/components/charts/area-chart';
import { fetchSparklineData } from '@/lib/mock/services/analytics';

const CINEMATIC_EASE = [0.16, 1, 0.3, 1];

interface SLO {
	id: string;
	name: string;
	target: number;
	current: number;
	status: 'healthy' | 'at-risk' | 'breached';
	errorBudget: number;
	window: string;
}

const mockSLOs: SLO[] = [
	{
		id: '1',
		name: 'API Uptime',
		target: 99.9,
		current: 99.95,
		status: 'healthy',
		errorBudget: 87.5,
		window: '30 days'
	},
	{
		id: '2',
		name: 'P95 Latency',
		target: 500,
		current: 420,
		status: 'healthy',
		errorBudget: 92.3,
		window: '30 days'
	},
	{
		id: '3',
		name: 'Error Rate',
		target: 0.1,
		current: 0.08,
		status: 'at-risk',
		errorBudget: 45.2,
		window: '30 days'
	}
];

export default function SLOPage() {
	const [slos, setSlos] = useState<SLO[]>(mockSLOs);
	const [sparklines, setSparklines] = useState<Record<string, any[]>>({});
	const [open, setOpen] = useState(false);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		async function load() {
			const [sloSparkline, healthySparkline, atRiskSparkline] = await Promise.all([
				fetchSparklineData('slo', 30),
				fetchSparklineData('healthy', 30),
				fetchSparklineData('at-risk', 30)
			]);
			setSparklines({
				slo: sloSparkline,
				healthy: healthySparkline,
				atRisk: atRiskSparkline
			});
			setLoading(false);
		}
		load();
	}, []);

	const healthySLOs = slos.filter(s => s.status === 'healthy').length;
	const atRiskSLOs = slos.filter(s => s.status === 'at-risk').length;
	const breachedSLOs = slos.filter(s => s.status === 'breached').length;

	return (
		<div className="space-y-6">
			<motion.div
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, ease: CINEMATIC_EASE }}
				className="flex items-center justify-between"
			>
				<div>
					<h1 className="text-4xl font-bold tracking-tight">SLO Tracking</h1>
					<p className="text-muted-foreground text-lg mt-1">Monitor your Service Level Objectives and error budgets</p>
				</div>
				<Dialog open={open} onOpenChange={setOpen}>
					<DialogTrigger asChild>
						<Button className="gap-2 bg-gradient-to-r from-primary to-primary/80 shadow-lg shadow-primary/20">
							<Plus className="h-4 w-4" />
							Create SLO
						</Button>
					</DialogTrigger>
					<DialogContent className="glass-card max-w-2xl">
						<DialogHeader>
							<DialogTitle>Create New SLO</DialogTitle>
							<DialogDescription>
								Define a Service Level Objective to track and ensure your services meet performance targets
							</DialogDescription>
						</DialogHeader>
						<div className="space-y-4 py-4">
							<div className="space-y-2">
								<Label htmlFor="name">SLO Name</Label>
								<Input id="name" placeholder="API Uptime" />
							</div>
							<div className="grid grid-cols-2 gap-4">
								<div className="space-y-2">
									<Label htmlFor="metric">Metric Type</Label>
									<Select>
										<SelectTrigger>
											<SelectValue placeholder="Select metric" />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value="availability">Availability</SelectItem>
											<SelectItem value="latency">Latency</SelectItem>
											<SelectItem value="error_rate">Error Rate</SelectItem>
											<SelectItem value="throughput">Throughput</SelectItem>
										</SelectContent>
									</Select>
								</div>
								<div className="space-y-2">
									<Label htmlFor="target">Target Value</Label>
									<Input id="target" type="number" placeholder="99.9" />
								</div>
							</div>
							<div className="space-y-2">
								<Label htmlFor="window">Time Window</Label>
								<Select>
									<SelectTrigger>
										<SelectValue placeholder="Select window" />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="7d">7 days</SelectItem>
										<SelectItem value="30d">30 days</SelectItem>
										<SelectItem value="90d">90 days</SelectItem>
									</SelectContent>
								</Select>
							</div>
						</div>
						<DialogFooter>
							<Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
							<Button onClick={() => setOpen(false)}>Create SLO</Button>
						</DialogFooter>
					</DialogContent>
				</Dialog>
			</motion.div>

			{/* Metrics */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.1, ease: CINEMATIC_EASE }}
				className="grid gap-4 md:grid-cols-4"
			>
				<MetricCardEnhanced
					title="Total SLOs"
					value={slos.length}
					description="Configured objectives"
					sparklineData={sparklines.slo}
					sparklineColor="#00D9FF"
				/>
				<MetricCardEnhanced
					title="Healthy"
					value={healthySLOs}
					change={{ value: 0, type: 'neutral' }}
					description="Meeting targets"
					sparklineData={sparklines.healthy}
					sparklineColor="#00FF88"
				/>
				<MetricCardEnhanced
					title="At Risk"
					value={atRiskSLOs}
					change={{ value: 0, type: 'neutral' }}
					description="Error budget low"
					sparklineData={sparklines.atRisk}
					sparklineColor="#FFD700"
				/>
				<MetricCardEnhanced
					title="Breached"
					value={breachedSLOs}
					change={{ value: 0, type: 'neutral' }}
					description="Target not met"
					sparklineData={sparklines.atRisk}
					sparklineColor="#FF4444"
				/>
			</motion.div>

			{/* SLO Cards */}
			<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
				{slos.map((slo, index) => (
					<motion.div
						key={slo.id}
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: 0.2 + index * 0.1, ease: CINEMATIC_EASE }}
					>
						<Card className="glass-card h-full border-border/50">
							<CardHeader>
								<div className="flex items-center justify-between">
									<CardTitle className="text-lg">{slo.name}</CardTitle>
									<Badge
										className={
											slo.status === 'healthy'
												? 'bg-green-500/20 text-green-500 border-green-500/50'
												: slo.status === 'at-risk'
												? 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50'
												: 'bg-red-500/20 text-red-500 border-red-500/50'
										}
									>
										{slo.status}
									</Badge>
								</div>
								<CardDescription>Target: {slo.target}{typeof slo.target === 'number' && slo.target > 1 ? 'ms' : '%'}</CardDescription>
							</CardHeader>
							<CardContent className="space-y-4">
								<div>
									<div className="flex items-center justify-between mb-2">
										<span className="text-sm text-muted-foreground">Current</span>
										<span className="text-lg font-bold">{slo.current}{typeof slo.current === 'number' && slo.current > 1 ? 'ms' : '%'}</span>
									</div>
									<Progress value={(slo.current / slo.target) * 100} className="h-2" />
								</div>
								<div>
									<div className="flex items-center justify-between mb-2">
										<span className="text-sm text-muted-foreground">Error Budget</span>
										<span className="text-sm font-medium">{slo.errorBudget.toFixed(1)}%</span>
									</div>
									<Progress value={slo.errorBudget} className="h-2" />
								</div>
								<div className="flex items-center gap-2 text-xs text-muted-foreground">
									<Clock className="h-3 w-3" />
									<span>Window: {slo.window}</span>
								</div>
							</CardContent>
						</Card>
					</motion.div>
				))}
			</div>
		</div>
	);
}

