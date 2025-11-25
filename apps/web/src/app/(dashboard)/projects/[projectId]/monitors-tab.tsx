'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AnimatedLineChart } from '@/components/charts/line-chart';
import { fetchMonitors, createMonitor } from '@/lib/mock/services/monitors';
import type { Monitor } from '@/lib/mock/services/monitors';

export function MonitorsTab({ projectId }: { projectId: string }) {
	const [monitors, setMonitors] = useState<Monitor[]>([]);
	const [loading, setLoading] = useState(true);
	const [open, setOpen] = useState(false);
	const [name, setName] = useState('');
	const [url, setUrl] = useState('');
	const [interval, setInterval] = useState('60');

	useEffect(() => {
		async function load() {
			const result = await fetchMonitors(projectId);
			setMonitors(result);
			setLoading(false);
		}
		load();
	}, [projectId]);

	const handleCreate = async () => {
		const monitor = await createMonitor(projectId, name, url, parseInt(interval));
		setMonitors([...monitors, monitor]);
		setOpen(false);
		setName('');
		setUrl('');
		setInterval('60');
	};

	if (loading) {
		return <div className="text-muted-foreground">Loading monitors...</div>;
	}

	return (
		<div className="space-y-4">
			<div className="flex items-center justify-between">
				<h2 className="text-xl font-semibold">Monitors</h2>
				<Dialog open={open} onOpenChange={setOpen}>
					<DialogTrigger asChild>
						<Button>
							<Plus className="mr-2 h-4 w-4" />
							Create Monitor
						</Button>
					</DialogTrigger>
					<DialogContent>
						<DialogHeader>
							<DialogTitle>Create New Monitor</DialogTitle>
							<DialogDescription>Monitor endpoint health and uptime</DialogDescription>
						</DialogHeader>
						<div className="space-y-4 py-4">
							<div className="space-y-2">
								<Label htmlFor="name">Name</Label>
								<Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
							</div>
							<div className="space-y-2">
								<Label htmlFor="url">URL</Label>
								<Input id="url" type="url" value={url} onChange={(e) => setUrl(e.target.value)} />
							</div>
							<div className="space-y-2">
								<Label htmlFor="interval">Interval (seconds)</Label>
								<Input id="interval" type="number" value={interval} onChange={(e) => setInterval(e.target.value)} />
							</div>
						</div>
						<DialogFooter>
							<Button onClick={handleCreate}>Create</Button>
						</DialogFooter>
					</DialogContent>
				</Dialog>
			</div>

			<div className="grid gap-4 md:grid-cols-2">
				{monitors.map((monitor, index) => (
					<motion.div
						key={monitor.id}
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: index * 0.1 }}
					>
					<Card className="h-full">
						<CardHeader>
							<CardTitle className="flex items-center justify-between">
								{monitor.name}
								<span
									className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium border ${
										monitor.status === 'up'
											? 'bg-green-500/20 text-green-400 border-green-500/30'
											: monitor.status === 'down'
											? 'bg-red-500/20 text-red-400 border-red-500/30'
											: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
									}`}
								>
									<div className={`h-1.5 w-1.5 rounded-full ${monitor.status === 'up' ? 'bg-green-400' : monitor.status === 'down' ? 'bg-red-400' : 'bg-yellow-400'}`} />
									{monitor.status.toUpperCase()}
								</span>
							</CardTitle>
							<CardDescription className="font-mono text-xs">{monitor.url}</CardDescription>
						</CardHeader>
						<CardContent className="space-y-6">
							<div className="grid grid-cols-2 gap-4">
								<div className="space-y-1">
									<p className="text-xs text-muted-foreground">Uptime</p>
									<p className="text-2xl font-bold">{monitor.uptime}%</p>
								</div>
								<div className="space-y-1">
									<p className="text-xs text-muted-foreground">Response Time</p>
									<p className="text-2xl font-bold">{monitor.responseTime}ms</p>
								</div>
							</div>
							<div className="h-[200px] -mx-6">
								<AnimatedLineChart data={monitor.metrics} dataKey="responseTime" />
							</div>
						</CardContent>
					</Card>
					</motion.div>
				))}
			</div>
		</div>
	);
}

